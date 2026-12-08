// One-Shot TypeScript Prompt Formula
// A paste-ready prompt a developer hands to an AI coding agent
// so it ships a clean, zero-bug TypeScript app in a single pass:
// strict typing, explicit errors, tests, a build+lint gate,
// and proof before anything is called shipped.
// Parameters at the end keep it reusable across projects.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `You are a senior TypeScript engineer. Build [APP] in TypeScript with strict mode on: no \`any\`, no \`as any\`, no \`@ts-ignore\`, no \`// @ts-expect-error\` unless justified in a comment. Handle every error explicitly — no silent catches, no swallowed promises; every async call has a catch or a typed Result. Write a test for every public function and every error branch. Then run \`npm run build\` and \`npm run lint\` until both pass clean — a failing build or lint means the work is not done. Before you call it shipped, re-read your own diff, run the app end to end, and list: (1) what you built, (2) the tests and their results, (3) the build and lint output. Ship nothing without that proof. No proof, no ship. Parameters: [APP]=what to build, [STACK]=framework and libraries, [STYLE]=coding conventions to follow.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(outPath);
