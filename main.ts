// SPDX-License-Identifier: MIT
// One Line for 2027: Bitcoin and AI — redo V2.
// A small program that writes one honest, checkable prediction
// about Bitcoin and AI agents in 2027 to /output/entry.txt.
//
// The line stakes two numbers on one event: a Bitcoin price level
// with a numeric confidence, and a binary agent-to-agent payment
// event that the end of 2027 can prove right or wrong.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The forecast, as its parts: a price threshold, a confidence
// level, and the agent-to-agent payment event.
const PRICE_LEVEL = "$150,000";
const CONFIDENCE_PCT = 65;
const DEADLINE = "end of 2027";

// One sentence, assembled from the parts above so the numbers
// stay visible in the source instead of buried in a string.
// The contrast at the end ("real work — not a demo") is the
// twist: the payment must be for genuine work, not a staged demo.
const LINE =
  `By ${DEADLINE}, Bitcoin trades above ${PRICE_LEVEL} ` +
  `(${CONFIDENCE_PCT}% likely), and one AI agent will have paid ` +
  `another in bitcoin for real work \u2014 not a demo.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Fail loudly instead of
// writing a line the gate would refuse.
function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, must be 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be one line");
  }
}

function main(): void {
  checkLine(LINE);
  const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, LINE, "utf8");
}

main();
