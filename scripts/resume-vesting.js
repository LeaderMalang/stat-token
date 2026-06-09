import { Connection, Keypair, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js";
import { getAssociatedTokenAddressSync, getAccount, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { StreamflowSolana, getBN } from "@streamflow/stream";
import BN from "bn.js";
import bs58 from "bs58";
import dotenv from "dotenv";

dotenv.config();

const DECIMALS = 6;
const MINT_ADDRESS = "CvzpbtGTpxX8JBZyoUKwfmMXyexdhYWRWua7ASy1C4eB";

// Only the 2 streams still pending (Liquidity Pool and Development Fund already succeeded)
const ALLOCATIONS = [
    { name: "Airdrop Reserve",  amount: 23_333_333, cliffMonths: 0, durationMonths: 0,  envKey: "AIRDROP_RECIPIENT" },
    { name: "DAO Treasury",     amount: 15_555_555, cliffMonths: 0, durationMonths: 48, envKey: "DAO_RECIPIENT"     },
];

async function main() {
    console.log("=== STAT Token Vesting Resume ===");
    console.log(`Mint: ${MINT_ADDRESS}`);

    const rpcUrl = process.env.RPC_URL || "https://api.mainnet-beta.solana.com";
    const connection = new Connection(rpcUrl, "confirmed");
    console.log(`Connected to: ${rpcUrl}`);

    // Load deployer keypair — supports both base58 and JSON array formats
    let deployer;
    let privateKeyArr;
    try {
        if (process.env.PRIVATE_KEY) {
            const raw = process.env.PRIVATE_KEY.trim();
            if (raw.startsWith("[")) {
                privateKeyArr = JSON.parse(raw);
            } else {
                privateKeyArr = Array.from(bs58.decode(raw));
            }
        }
    } catch (e) {
        privateKeyArr = null;
    }

    if (!privateKeyArr || privateKeyArr.length === 0) {
        console.error("❌ PRIVATE_KEY not found in .env. Cannot resume without deployer keypair.");
        process.exit(1);
    }

    deployer = Keypair.fromSecretKey(new Uint8Array(privateKeyArr));
    console.log(`Deployer Public Key: ${deployer.publicKey.toString()}`);

    // Check SOL balance
    const solBalance = await connection.getBalance(deployer.publicKey);
    console.log(`Deployer SOL Balance: ${solBalance / LAMPORTS_PER_SOL} SOL`);
    if (solBalance < 0.1 * LAMPORTS_PER_SOL) {
        console.error("❌ Deployer SOL balance is too low. Top up with at least 0.5 SOL and retry.");
        process.exit(1);
    }

    // Verify STAT token balance before attempting any streams
    const MINT = new PublicKey(MINT_ADDRESS);
    const deployerAta = getAssociatedTokenAddressSync(MINT, deployer.publicKey, false, TOKEN_PROGRAM_ID);

    let ataInfo;
    try {
        ataInfo = await getAccount(connection, deployerAta, "confirmed", TOKEN_PROGRAM_ID);
    } catch (e) {
        console.error("❌ Could not fetch deployer STAT token account. Does it exist?", e.message);
        process.exit(1);
    }

    // 23,333,333 + 15,555,555 = 38,888,888 STAT needed for the 2 remaining streams
    const totalNeededRaw = 38_888_888n * BigInt(10 ** DECIMALS);
    if (ataInfo.amount < totalNeededRaw) {
        const have = (Number(ataInfo.amount) / 10 ** DECIMALS).toLocaleString();
        const need = (Number(totalNeededRaw) / 10 ** DECIMALS).toLocaleString();
        console.error(`❌ Insufficient STAT tokens: have ${have}, need ${need}`);
        process.exit(1);
    }
    console.log(`STAT Balance OK: ${(Number(ataInfo.amount) / 10 ** DECIMALS).toLocaleString()} STAT in deployer ATA`);

    // Create the 4 remaining vesting streams
    console.log("\n--- Resuming Vesting Stream Setup via Streamflow ---");
    const streamClient = new StreamflowSolana.SolanaStreamClient(rpcUrl);

    for (const alloc of ALLOCATIONS) {
        console.log(`\nProcessing ${alloc.name}...`);

        const recipient = process.env[alloc.envKey];
        if (!recipient) {
            console.error(`❌ Missing ${alloc.envKey} in .env`);
            process.exit(1);
        }
        console.log(`Recipient for ${alloc.name}: ${recipient}`);

        const netAmountRaw = Math.floor(alloc.amount / 1.005);
        const totalAmountBN = getBN(netAmountRaw, DECIMALS);

        const SECONDS_PER_MONTH = 30 * 24 * 60 * 60;
        const nowInSeconds = Math.floor(Date.now() / 1000);

        const isImmediate = alloc.durationMonths === 0 && alloc.cliffMonths === 0;
        const start = nowInSeconds + 60;
        const cliff = isImmediate ? start : start + (alloc.cliffMonths * SECONDS_PER_MONTH);
        const durationSeconds = isImmediate ? 60 : alloc.durationMonths * SECONDS_PER_MONTH;

        const period = isImmediate ? 60 : SECONDS_PER_MONTH;
        const periodsCount = Math.max(1, Math.floor(durationSeconds / period));
        const amountPerPeriod = totalAmountBN.div(new BN(periodsCount));

        const createStreamParams = {
            recipient: recipient,
            tokenId: MINT_ADDRESS,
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
            automaticWithdrawal: false,
            withdrawalFrequency: 0,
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
            console.log(`View on Streamflow: https://app.streamflow.finance/contract/solana/mainnet/${metadataId}`);
        } catch (error) {
            console.error(`Failed to create stream for ${alloc.name}:`, error.message || error);
        }
    }

    console.log("\n=== Resume Complete ===");
}

main().catch((err) => {
    console.error("Resume failed:", err);
});
