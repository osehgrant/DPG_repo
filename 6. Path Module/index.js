import path from "path";

console.log(path.basename("C:/Users/GRANT/OneDrive/Desktop/Full Stack Development/Revision-On-NodeJS/6. Path Module/index.js"));
console.log(path.dirname("C:/Users/GRANT/OneDrive/Desktop/Full Stack Development/Revision-On-NodeJS/6. Path Module/index.js"));
console.log(path.extname("C:/Users/GRANT/OneDrive/Desktop/Full Stack Development/Revision-On-NodeJS/6. Path Module/index.js"));
console.log(path.parse("C:/Users/GRANT/OneDrive/Desktop/Full Stack Development/Revision-On-NodeJS/6. Path Module/index.js"));
console.log(path.join("C:/Users/GRANT/OneDrive/Desktop", "Full Stack Development", "Revision-On-NodeJS", "6. Path Module", "index.js"));
console.log(path.resolve("C:/Users/GRANT/OneDrive/Desktop", "Full Stack Development", "Revision-On-NodeJS", "6. Path Module", "index.js"));
console.log(path.isAbsolute("C:/Users/GRANT/OneDrive/Desktop/Full Stack Development/Revision-On-NodeJS/6. Path Module/index.js"));
console.log(path.isAbsolute("./index.js"));
console.log(path.sep);