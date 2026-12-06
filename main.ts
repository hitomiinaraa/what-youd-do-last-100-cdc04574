import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
// A steady hand keeps the lantern brass bright against the morning damp.

const line = "I'd buy an $86 bus ticket home, a $9 bowl of soup, and $5 of flowers for my mother, because if this is my last $100, I want to arrive fed, loved, and not empty-handed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
