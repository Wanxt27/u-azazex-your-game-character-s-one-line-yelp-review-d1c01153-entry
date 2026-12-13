import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const review =
  '★☆☆☆☆ He respawned into the same boss slam 14 times, skipped my only cutscene, hoards 99 potions "for later," then blamed my hitbox — I did the dying, he did the reviewing.';

function validate(line: string): void {
  if (!line || line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single non-empty line");
  }
  const count = [...line].length;
  if (count < 1 || count > 199) {
    throw new Error(`entry length ${count} outside 1-199`);
  }
}

async function main(): Promise<void> {
  validate(review);
  const outDir = process.env.OUTPUT_DIR || "/output";
  await mkdir(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  await writeFile(target, review + "\n", "utf8");
  const back = await readFile(target, "utf8");
  if (back !== review + "\n") throw new Error("read-back mismatch");
  console.log(`wrote ${[...review].length} chars to ${target}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
