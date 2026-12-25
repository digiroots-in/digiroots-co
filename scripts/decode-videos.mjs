// Portfolio videos are stored base64-encoded in public/work/videos-src/
// because the GitHub connector used to push this branch only accepts UTF-8
// text. This prebuild step decodes them into public/work/videos/ so the
// deployed site serves real .webm/.mp4 files. If the binaries are ever
// committed directly, delete videos-src/ and this script.
import fs from "node:fs";
import path from "node:path";

const srcDir = path.join(process.cwd(), "public/work/videos-src");
const outDir = path.join(process.cwd(), "public/work/videos");
if (fs.existsSync(srcDir)) {
  fs.mkdirSync(outDir, { recursive: true });
  for (const file of fs.readdirSync(srcDir)) {
    if (!file.endsWith(".b64")) continue;
    const data = Buffer.from(
      fs.readFileSync(path.join(srcDir, file), "utf8").replace(/\s/g, ""),
      "base64",
    );
    fs.writeFileSync(path.join(outDir, file.slice(0, -4)), data);
  }
}
