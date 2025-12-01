import * as fs from "fs"


fs.mkdir("c:\\nodejs", function(error) {
  if (error) throw error
  console.log("Directory created successfully")
})

//fs.writeFile("c:\\nodejs\\test\\courses\\info.txt", "This is a test file", function(error) {
 // if (error) throw error
//  console.log("File created successfully")
//})

fs.readFile("c:\\nodejs\\test\\courses\\info.txt", "utf-8", function(error, data) {
  if (error) throw error
  console.log(data)
})