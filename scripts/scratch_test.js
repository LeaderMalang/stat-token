import {
    Connection,
    Keypair,
    SystemProgram,
    Transaction,
    sendAndConfirmTransaction,
} from "@solana/web3.js";
import {
    TOKEN_2022_PROGRAM_ID,
    ExtensionType,
    createInitializeMintInstruction,
    getMintLen,
    createInitializeMetadataPointerInstruction,
} from "@solana/spl-token";
import {
    createInitializeInstruction,
    pack,
} from "@solana/spl-token-metadata";
import dotenv from "dotenv";

dotenv.config();

async function test() {
    const connection = new Connection("https://api.devnet.solana.com", "confirmed");
    const privateKeyArr = JSON.parse(process.env.PRIVATE_KEY);
    const deployer = Keypair.fromSecretKey(new Uint8Array(privateKeyArr));

    const mintKeypair = Keypair.generate();
    const mint = mintKeypair.publicKey;
    
    console.log("Mint", mint.toString());

    const metadata = {
        mint: mint,
        name: "Test Token",
        symbol: "TEST",
        uri: "https://example.com/meta.json",
        additionalMetadata: [
            ["foo", "bar"],
        ],
    };

    const extensions = [ExtensionType.MetadataPointer];
    const mintLen = getMintLen(extensions);
    console.log("mintLen for MetadataPointer:", mintLen);
    
    const TYPE_SIZE = 2;
    const LENGTH_SIZE = 2;
    const metadataLen = TYPE_SIZE + LENGTH_SIZE + pack(metadata).length;
    console.log("metadataLen:", metadataLen);
    
    const totalSpace = mintLen + metadataLen;
    console.log("totalSpace:", totalSpace);
    
    const mintLamports = await connection.getMinimumBalanceForRentExemption(totalSpace);

    const mintTransaction = new Transaction().add(
        SystemProgram.createAccount({
            fromPubkey: deployer.publicKey,
            newAccountPubkey: mint,
            space: mintLen,
            lamports: mintLamports,
            programId: TOKEN_2022_PROGRAM_ID,
        }),
        createInitializeMetadataPointerInstruction(
            mint,
            deployer.publicKey,
            mint,
            TOKEN_2022_PROGRAM_ID
        ),
        createInitializeMintInstruction(
            mint,
            6,
            deployer.publicKey,
            deployer.publicKey,
            TOKEN_2022_PROGRAM_ID
        ),
        createInitializeInstruction({
            programId: TOKEN_2022_PROGRAM_ID,
            mint: mint,
            metadata: mint,
            name: metadata.name,
            symbol: metadata.symbol,
            uri: metadata.uri,
            mintAuthority: deployer.publicKey,
            updateAuthority: deployer.publicKey,
        })
    );

    try {
        const sig = await sendAndConfirmTransaction(connection, mintTransaction, [deployer, mintKeypair]);
        console.log("Success!", sig);
    } catch (e) {
        console.error("Failed!", e);
    }
}

test();
