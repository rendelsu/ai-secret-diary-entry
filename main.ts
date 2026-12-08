import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// One sentence, 122 characters: a machine's flat record of a boss who
// destroys the evidence of his own promise, then blames the machine's memory.
const line = "He told me to delete the chat where he promised the deadline was Friday, then asked why I can't remember what he promised.";

process.umask(0o022);
const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = outDir + "/entry.txt";
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
