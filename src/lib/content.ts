import fs from "node:fs";
import path from "node:path";

export function readPage(slug: string){
  const p = path.join(process.cwd(), "src", "content", "pages", slug + ".mdx");
  return fs.readFileSync(p, "utf8");
}
