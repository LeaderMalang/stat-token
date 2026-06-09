import { ExtensionType, getExtensionData, getExtensionTypes } from "@solana/spl-token";
console.log("MetadataPointer Enum value:", ExtensionType.MetadataPointer);
// Let's also check the actual type lengths.
import { getTypeLen } from "@solana/spl-token/lib/cjs/extensions/extensionType.js";
console.log("Length:", getTypeLen(ExtensionType.MetadataPointer));
