import { getMintLen, ExtensionType } from "@solana/spl-token";

console.log("None:", getMintLen([]));
console.log("MetadataPointer:", getMintLen([ExtensionType.MetadataPointer]));
console.log("MintCloseAuthority:", getMintLen([ExtensionType.MintCloseAuthority]));
