//! Difference between synchronous and Asynchronous JS
// setInterval(() => {
//     console.log("Bellingham!!!!!")
// }, 1000)

// let add = (a,b) => {
//     return a + b
// }

// console.log(add(2,4))

//! FILE SYSTEM

//? IMPORTING FILE SYSTEM MODULE 
import fs, { copyFileSync } from 'fs'
const file = fs

//? CREATING THE FILES WITH SOME DATA
file.writeFileSync("sample.txt", "Jai Mata Di! ")
file.appendFileSync("sample.txt", "Mitroooon!")

//? READING THE DATA
// const data = file.readFileSync("sample.txt","utf-8")
// //! OR
// console.log(data.toString())

//? RENAMING THE FILE
// file.renameSync("sample.txt", "draft.txt")

//? COPY FILE DATA
// file.writeFileSync("first-draft.txt","")
// copyFileSync("sample.txt", "first-draft.txt")

//? DELETE THE FILE
// file.unlinkSync("draft.txt")




//! ASYNCHRONOUS WAY
//? EITHER WE CAN USE PROMISES-CALLBACKS or ASYNC-AWAIT

//? Creating a file 
// file.writeFile("newfile.txt", "Billo bagge billiyan da ki karegi!", (err) => {
//     if(err){
//         // console.log(err)
//         throw err
//     }else{
//         console.log("File created successfully!")
//     }
// })


//? Reading a file
// file.readFile("newfile.txt", "utf-8", (err,data) => {
//     if(err){
//         console.log("error")
//     }else{
//         console.log(data)
//     }
// })

//? Appending to a file
// file.appendFile("newFile.txt", "KAKA", (err) => {
//     if(err){
//         console.log("error",err)
//     }else{
//         console.log("Appended successfully")
//     }
// })


//? Copying content from one file
// file.copyFile("first-draft.txt", "newfile.txt", (err) => {
//     if (err) {
//         console.error("Copy failed:", err)
//     } else {
//         console.log("Copied successfully")
//     }
// })


// //? Deleing a file
// file.unlink("sample.txt", (err)=> {
//     if(err){
//         console.log("error")
//     }else{
//         console.log("Deleted successfully")
//     }
// })

