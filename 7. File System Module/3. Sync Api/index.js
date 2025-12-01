import * as fs from "fs"

fs.mkdirSync("c:\\nodejs\\sync\\test\\courses", { recursive: true })


fs.rmdirSync("c:\\nodejs\\sync\\test\\courses")