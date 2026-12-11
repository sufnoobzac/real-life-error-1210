const fs = require("fs");
const path = require("path");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is required");
}

const message = "423 Locked: You can see your keys but cannot reach them.";

fs.writeFileSync(path.join(outputDir, "entry.txt"), message, "utf8");
