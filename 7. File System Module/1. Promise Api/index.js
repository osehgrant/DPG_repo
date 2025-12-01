import * as fs from "fs/promises";

try {
  const info = await fs.stat("example_copy.txt");
  console.log(info.isDirectory());
  console.log(info.isFile());
} catch (error) {
  console.log(error);
}
