import {
    Connection,
    Keypair,
    SystemProgram,
    Transaction,
    sendAndConfirmTransaction,
    LAMPORTS_PER_SOL,
    PublicKey
} from "@solana/web3.js";
import {
    TOKEN_PROGRAM_ID,
    createInitializeMintInstruction,
    getMinimumBalanceForRentExemptMint,
    MINT_SIZE,
    getAssociatedTokenAddressSync,
    createAssociatedTokenAccountInstruction,
    createMintToInstruction,
    createSetAuthorityInstruction,
    AuthorityType
} from "@solana/spl-token";
import { createCreateMetadataAccountV3Instruction } from "@metaplex-foundation/mpl-token-metadata";
import { StreamflowSolana, getBN } from "@streamflow/stream";
import BN from "bn.js";
import bs58 from "bs58";
import dotenv from "dotenv";

dotenv.config();

// Configuration constants
const DECIMALS = 6;
const TOTAL_SUPPLY = 777_777_777;

// Allocation breakdown — envKey maps to .env variable for mainnet recipient address
const ALLOCATIONS = [
    { name: "Community Rewards",  amount: 311_111_111, cliffMonths: 3,  durationMonths: 24, envKey: "COMMUNITY_RECIPIENT" },
    { name: "Team Vesting",       amount: 155_555_556, cliffMonths: 12, durationMonths: 36, envKey: "TEAM_RECIPIENT" },
    { name: "Strategic Partners", amount: 116_666_666, cliffMonths: 6,  durationMonths: 18, envKey: "STRATEGIC_RECIPIENT" },
    { name: "Liquidity Pool",     amount: 77_777_778,  cliffMonths: 0,  durationMonths: 0,  envKey: "LIQUIDITY_RECIPIENT" },
    { name: "Development Fund",   amount: 77_777_778,  cliffMonths: 0,  durationMonths: 12, envKey: "DEVELOPMENT_RECIPIENT" },
    { name: "Airdrop Reserve",    amount: 23_333_333,  cliffMonths: 0,  durationMonths: 0,  envKey: "AIRDROP_RECIPIENT" },
    { name: "DAO Treasury",       amount: 15_555_555,  cliffMonths: 0,  durationMonths: 48, envKey: "DAO_RECIPIENT" },
];

async function main() {
    console.log("=== STAT Token Deployment Pipeline ===");

    // 1. Setup Connection and Deployer Keypair
    const rpcUrl = process.env.RPC_URL || "https://api.devnet.solana.com";
    const connection = new Connection(rpcUrl, "confirmed");
    console.log(`Connected to: ${rpcUrl}`);

    let deployer;
    let privateKeyArr;
    try {
        if (process.env.PRIVATE_KEY) {
            const raw = process.env.PRIVATE_KEY.trim();
            if (raw.startsWith("[")) {
                // JSON byte array format: [1,2,3,...,64]
                privateKeyArr = JSON.parse(raw);
            } else {
                // Base58-encoded private key
                privateKeyArr = Array.from(bs58.decode(raw));
            }
        }
    } catch (e) {
        privateKeyArr = null;
    }

    if (!privateKeyArr || privateKeyArr.length === 0) {
        console.log("No valid PRIVATE_KEY found in .env, generating a new keypair for Devnet...");
        deployer = Keypair.generate();
        console.log(`Deployer Public Key: ${deployer.publicKey.toString()}`);
        console.log(`Deployer Private Key (SAVE THIS): [${deployer.secretKey.toString()}]`);
        
        console.log("Airdropping 5 SOL to deployer for deployment fees...");
        try {
            const airdropSignature = await connection.requestAirdrop(deployer.publicKey, 5 * LAMPORTS_PER_SOL);
            const latestBlockHash = await connection.getLatestBlockhash();
            await connection.confirmTransaction({
                blockhash: latestBlockHash.blockhash,
                lastValidBlockHeight: latestBlockHash.lastValidBlockHeight,
                signature: airdropSignature,
            });
            console.log("Airdrop successful.");
        } catch (airdropError) {
            console.warn("⚠️ Airdrop failed (Devnet often rate limits). You must fund this wallet manually:");
            console.warn(`https://faucet.solana.com/?key=${deployer.publicKey.toString()}`);
        }
    } else {
        deployer = Keypair.fromSecretKey(new Uint8Array(privateKeyArr));
        console.log(`Deployer Public Key: ${deployer.publicKey.toString()}`);
    }

    const balance = await connection.getBalance(deployer.publicKey);
    console.log(`Deployer Balance: ${balance / LAMPORTS_PER_SOL} SOL`);
    if (balance < 0.1 * LAMPORTS_PER_SOL) {
        console.error("❌ Deployer balance is too low to deploy. Please fund the wallet and run again.");
        process.exit(1);
    }

    const isMainnet = process.env.CLUSTER === "mainnet-beta";
    const ownerAddress = process.env.OWNER_ADDRESS;
    if (isMainnet && !ownerAddress) {
        console.error("❌ OWNER_ADDRESS is required for mainnet deployment. Set it in .env.");
        process.exit(1);
    }
    const newOwner = ownerAddress ? new PublicKey(ownerAddress) : null;
    if (newOwner) {
        console.log(`Owner (authority recipient): ${newOwner.toString()}`);
    }

    const metadataUri = process.env.METADATA_URI || "https://raw.githubusercontent.com/placeholder/stat-metadata/main/metadata.json";
    if (isMainnet && (!process.env.METADATA_URI || process.env.METADATA_URI.includes("placeholder"))) {
        console.error("❌ METADATA_URI is required for mainnet deployment. Set a permanent Arweave or IPFS URL in .env.");
        process.exit(1);
    }

    // 2. Create SPL Token Mint with Metaplex Metadata
    const mintKeypair = Keypair.generate();
    const mint = mintKeypair.publicKey;
    
    // Authorities
    const mintAuthority = deployer.publicKey;
    const freezeAuthority = deployer.publicKey;
    const updateAuthority = newOwner ?? deployer.publicKey;

    console.log(`\n--- 1. Creating Standard SPL Token Mint ---`);
    console.log(`Mint Address: ${mint.toString()}`);

    // Get Metadata PDA
    const METADATA_PROGRAM_ID = new PublicKey("metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s");
    const [metadataPDA] = PublicKey.findProgramAddressSync(
        [
            Buffer.from("metadata"),
            METADATA_PROGRAM_ID.toBuffer(),
            mint.toBuffer()
        ],
        METADATA_PROGRAM_ID
    );

    // Metadata Definition
    const tokenMetadata = {
        name: "STAT Token",
        symbol: "STAT",
        uri: metadataUri,
        sellerFeeBasisPoints: 0,
        creators: null,
        collection: null,
        uses: null
    };

    const mintLamports = await getMinimumBalanceForRentExemptMint(connection);

    console.log("Building Mint and Metadata transactions...");
    const mintTransaction = new Transaction().add(
        SystemProgram.createAccount({
            fromPubkey: deployer.publicKey,
            newAccountPubkey: mint,
            space: MINT_SIZE,
            lamports: mintLamports,
            programId: TOKEN_PROGRAM_ID,
        }),
        createInitializeMintInstruction(
            mint,
            DECIMALS,
            mintAuthority,
            freezeAuthority,
            TOKEN_PROGRAM_ID
        ),
        createCreateMetadataAccountV3Instruction(
            {
                metadata: metadataPDA,
                mint: mint,
                mintAuthority: mintAuthority,
                payer: deployer.publicKey,
                updateAuthority: updateAuthority,
            },
            {
                createMetadataAccountArgsV3: {
                    data: tokenMetadata,
                    isMutable: true,
                    collectionDetails: null
                }
            }
        )
    );

    console.log("Sending Mint creation transaction...");
    const mintTxSig = await sendAndConfirmTransaction(connection, mintTransaction, [deployer, mintKeypair], { commitment: "confirmed" });
    console.log(`Mint Created! Signature: ${mintTxSig}`);

    // 3. Create Deployer ATA & Mint Total Supply
    console.log(`\n--- 2. Minting Total Supply ---`);
    const deployerAta = getAssociatedTokenAddressSync(
        mint,
        deployer.publicKey,
        false,
        TOKEN_PROGRAM_ID
    );

    const mintSupplyTransaction = new Transaction().add(
        createAssociatedTokenAccountInstruction(
            deployer.publicKey,
            deployerAta,
            deployer.publicKey,
            mint,
            TOKEN_PROGRAM_ID
        ),
        createMintToInstruction(
            mint,
            deployerAta,
            mintAuthority,
            BigInt(TOTAL_SUPPLY) * BigInt(10 ** DECIMALS),
            [],
            TOKEN_PROGRAM_ID
        )
    );

    console.log("Sending Mint-To transaction...");
    const mintSupplyTxSig = await sendAndConfirmTransaction(connection, mintSupplyTransaction, [deployer], { commitment: "confirmed" });
    console.log(`Total Supply Minted to ${deployerAta.toString()}! Signature: ${mintSupplyTxSig}`);

    // Transfer mint authority to owner, or disable it permanently on devnet
    console.log(`\n--- 2b. Transferring Mint Authority ---`);
    const mintAuthorityTarget = newOwner ?? null;
    const disableMintTx = new Transaction().add(
        createSetAuthorityInstruction(
            mint,
            mintAuthority,
            AuthorityType.MintTokens,
            mintAuthorityTarget,
            [],
            TOKEN_PROGRAM_ID
        )
    );
    const disableMintSig = await sendAndConfirmTransaction(connection, disableMintTx, [deployer], { commitment: "confirmed" });
    console.log(mintAuthorityTarget
        ? `Mint authority transferred to ${mintAuthorityTarget}! Signature: ${disableMintSig}`
        : `Mint authority disabled! Signature: ${disableMintSig}`
    );

    // 4. Setup Streamflow Vesting
    console.log(`\n--- 3. Setting up Vesting via Streamflow ---`);

    if (isMainnet) {
        console.log("Mainnet mode: reading recipient addresses from .env");
    } else {
        console.log("Devnet mode: generating temporary test wallets for allocations");
    }

    const streamClient = new StreamflowSolana.SolanaStreamClient(rpcUrl);

    for (const alloc of ALLOCATIONS) {
        console.log(`\nProcessing ${alloc.name}...`);

        // On mainnet use the pre-configured recipient from .env; on devnet generate a throwaway wallet.
        let recipient;
        if (isMainnet) {
            recipient = process.env[alloc.envKey];
            if (!recipient) {
                console.error(`❌ Missing ${alloc.envKey} in .env — set all recipient addresses before mainnet deployment.`);
                process.exit(1);
            }
            console.log(`Recipient for ${alloc.name}: ${recipient}`);
        } else {
            const recipientKeypair = Keypair.generate();
            recipient = recipientKeypair.publicKey.toString();
            console.log(`Generated test wallet for ${alloc.name}: ${recipient}`);
            console.log(`(Private Key: [${recipientKeypair.secretKey.toString()}])`);
        }

        // Streamflow charges a 0.5% protocol fee ON TOP of the deposited amount.
        // To ensure we don't run out of our exact 777,777,777 supply, we must size the
        // deposited amount such that (Amount * 1.005) = Allocation.
        const netAmountRaw = Math.floor(alloc.amount / 1.005);
        const totalAmountBN = getBN(netAmountRaw, DECIMALS);

        const SECONDS_PER_MONTH = 30 * 24 * 60 * 60;
        const nowInSeconds = Math.floor(Date.now() / 1000);
        
        const isImmediate = alloc.durationMonths === 0 && alloc.cliffMonths === 0;
        const start = nowInSeconds + 60; // start 1 minute from now
        const cliff = isImmediate ? start : start + (alloc.cliffMonths * SECONDS_PER_MONTH);
        const durationSeconds = isImmediate ? 60 : alloc.durationMonths * SECONDS_PER_MONTH;
        
        const period = isImmediate ? 60 : SECONDS_PER_MONTH; // Release frequency (monthly or immediate 1min)
        const periodsCount = Math.max(1, Math.floor(durationSeconds / period));
        const amountPerPeriod = totalAmountBN.div(new BN(periodsCount));

        const createStreamParams = {
            recipient: recipient,
            tokenId: mint.toString(),
            start: start,
            amount: totalAmountBN,
            period: period,
            cliff: cliff,
            cliffAmount: new BN(0),
            amountPerPeriod: amountPerPeriod,
            name: alloc.name,
            canTopup: false,
            cancelableBySender: true,
            cancelableByRecipient: false,
            transferableBySender: true,
            transferableByRecipient: false,
            automaticWithdrawal: true,
            withdrawalFrequency: period,
            partner: null
        };

        try {
            console.log(`Creating vesting stream for ${netAmountRaw} STAT (plus 0.5% Streamflow fee = ~${alloc.amount} total) to ${recipient}`);
            const { txId, metadataId } = await streamClient.create(createStreamParams, {
                sender: deployer,
                isNative: false,
            });
            console.log(`${alloc.name} Vesting Stream created successfully!`);
            console.log(`Stream ID: ${metadataId}`);
            const cluster = isMainnet ? "mainnet" : "devnet";
            console.log(`View on Streamflow: https://app.streamflow.finance/contract/solana/${cluster}/${metadataId}`);
        } catch (error) {
            console.error(`Failed to create stream for ${alloc.name}:`, error.message || error);
        }
    }

    // 4. Transfer freeze authority and metadata update authority to owner
    if (newOwner) {
        console.log(`\n--- 4. Transferring Remaining Authorities to Owner ---`);
        console.log(`Owner: ${newOwner.toString()}`);

        const freezeTx = new Transaction().add(
            createSetAuthorityInstruction(
                mint,
                deployer.publicKey,
                AuthorityType.FreezeAccount,
                newOwner,
                [],
                TOKEN_PROGRAM_ID
            )
        );
        const freezeSig = await sendAndConfirmTransaction(connection, freezeTx, [deployer], { commitment: "confirmed" });
        console.log(`Freeze authority transferred! Signature: ${freezeSig}`);

        console.log(`\nAll authorities transferred to owner: ${newOwner.toString()}`);
    }

    console.log("\n=== Deployment Complete ===");
}

main().catch((err) => {
    console.error("Deployment failed:", err);
});
