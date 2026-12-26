import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
writeFileSync(
  output + "/" + name.slice(0, -3) + ".out",
  readFileSync(input + "/" + name, "utf8")
    .split("\n")
    .map((line) => line.replace(/(.)(.)/gsu, "$2$1"))
    .join("\n"),
);
