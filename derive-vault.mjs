import { PublicKey } from "@solana/web3.js";

const WALLET = new PublicKey("B2M6bVA2Ak5XGuvhRsd1BR1FN8SZRcjfzECiFWxgVcMx");
const PROGRAM_ID = new PublicKey("11111111111111111111111111111111");

const [vaultPda, bump] = PublicKey.findProgramAddressSync(
  [Buffer.from("vault"), WALLET.toBuffer()],
  PROGRAM_ID
);

console.log("Authority:", WALLET.toBase58());
console.log("Program ID:", PROGRAM_ID.toBase58());
console.log("Vault PDA:", vaultPda.toBase58());
console.log("Bump:", bump);
