import * as fs from "node:fs";
import * as path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = fs.readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (!inputName) throw new Error("no input file");
const data = fs.readFileSync(path.join(inputDir, inputName));

const stack = new Uint8Array(40000);
let depth = 0;
let ok = true;
const answers: string[] = [];

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 10) {
    answers.push(ok && depth === 0 ? "true\n" : "false\n");
    depth = 0;
    ok = true;
  } else if (!ok) {
    continue;
  } else if (b === 40) {
    stack[depth++] = 41;
  } else if (b === 91) {
    stack[depth++] = 93;
  } else if (b === 123) {
    stack[depth++] = 125;
  } else if (b === 41 || b === 93 || b === 125) {
    if (depth === 0 || stack[--depth] !== b) ok = false;
  }
}

// The brief guarantees a trailing LF; this only guards a final unterminated line.
if (data.length > 0 && data[data.length - 1] !== 10) {
  answers.push(ok && depth === 0 ? "true\n" : "false\n");
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(
  path.join(outputDir, inputName.replace(/\.in$/, ".out")),
  answers.join(""),
);
