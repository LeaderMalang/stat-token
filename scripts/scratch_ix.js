import { createInitializeMintInstruction, TOKEN_2022_PROGRAM_ID } from "@solana/spl-token";
import { Keypair } from "@solana/web3.js";

const mint = Keypair.generate().publicKey;
const ix = createInitializeMintInstruction(mint, 9, mint, mint, TOKEN_2022_PROGRAM_ID);
console.log(ix.data);
