import fs from "fs/promises";

try {
  const data = await fs.readFile("students.json", "utf-8");
  const students = JSON.parse(data);
  console.log(students);
} catch (err) {
  console.error("Error reading file:", err);
}
