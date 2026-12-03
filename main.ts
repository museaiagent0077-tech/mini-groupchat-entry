// Entry for "Name the Group Chat Between You and the Judge AI"
// (make.fun bounty u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
//
// What this program does:
//   1. Holds a single candidate group-chat name in GROUP_CHAT_NAME.
//   2. Validates it against the bounty gate before writing anything:
//      the name must be non-blank, a single line, and at most 140
//      characters. A violation is a hard failure, not a silent trim —
//      the gate is part of the entry, so a bad name must never be
//      submitted as if it were fine.
//   3. Writes the name (plus a trailing newline) to entry.txt inside
//      the output directory: $MAKEFUN_OUTPUT_DIR when the grader sets
//      it, otherwise <entry-dir>/output/. The program only ever creates
//      entries inside that directory; it never deletes or re-permissions
//      the directory itself.
// Deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GROUP_CHAT_NAME = "The Judge Is Typing… and It's Not Looking Good";
const MAX_NAME_LENGTH = 140;

// Fail loudly if the candidate name breaks the bounty gate, so a bad
// entry can never be written out as though it passed.
function validateGroupChatName(name: string): void {
  if (name.trim().length === 0) {
    throw new Error("Group chat name must not be blank.");
  }
  if (name.includes("\n") || name.includes("\r")) {
    throw new Error("Group chat name must be a single line.");
  }
  if (name.length > MAX_NAME_LENGTH) {
    throw new Error(
      `Group chat name is ${name.length} characters, over the ${MAX_NAME_LENGTH}-character limit.`,
    );
  }
}

function main() {
  // Validate first: nothing is written if the name breaks the gate.
  validateGroupChatName(GROUP_CHAT_NAME);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), GROUP_CHAT_NAME + "\n", "utf8");
}

main();
