const fs = require("fs");
const path = require("path");

const LINE = "I swallowed your boarding pass, three coins and a hair tie, and you still blame me for eating one sock.";

function main() {
  if (LINE.length < 1 || LINE.length > 280) {
    console.error("entry line must be 1-280 chars, got " + LINE.length);
    process.exit(1);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n")) {
    console.error("entry line must be a single non-blank line");
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, "entry.txt");
  fs.writeFileSync(target, LINE + "\n", "utf8");
  const back = fs.readFileSync(target, "utf8");
  if (back !== LINE + "\n") {
    console.error("read-back mismatch: entry.txt does not match the line");
    process.exit(1);
  }
  if (Buffer.byteLength(back, "utf8") > 280) {
    console.error("entry.txt exceeds 280 bytes");
    process.exit(1);
  }
  console.log("wrote " + target + " (" + LINE.length + " chars)");
}

main();
