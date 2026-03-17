import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const distDir = join(root, "dist");

const rootFilesToCopy = readdirSync(root).filter((entry) => {
  const fullPath = join(root, entry);
  return statSync(fullPath).isFile() && entry.endsWith(".html");
});

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });

for (const file of rootFilesToCopy) {
  cpSync(join(root, file), join(distDir, file));
}

const directoriesToCopy = ["assets", "src"];

for (const directory of directoriesToCopy) {
  const source = join(root, directory);
  if (existsSync(source)) {
    cpSync(source, join(distDir, directory), { recursive: true });
  }
}

