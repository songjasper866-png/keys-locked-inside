import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "You started calling your thumb 'the future' after you got that smart lock, so we're staying inside and the future can let you in.";

if (sentence.length > 280) {
  throw new Error(`Entry is ${sentence.length} characters; the limit is 280.`);
}

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", `${sentence}\n`, "utf8");
console.log(sentence);
