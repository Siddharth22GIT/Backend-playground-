//! FS MODULE - Core module, we can directly use it by importing it.
//? SYNCHRONOUS FILE READING and ASYNCHRONOUS FILE READING

//? SYNC MODE
// const fs = require('fs')
// console.log("Sync reading started...");

// let data = fs.readFileSync('rev.txt', "utf-8")

// console.log(data);
// console.log("Sync reading completed!");



//? ASYNC MODE

// console.log("Async reading started...");

// fs.readFile('rev.txt', 'utf-8', (err,data) => {
//     if(err){
//         console.log("ERROR READING FILE!");
//     }
//     else{
//         console.log(data);
//         console.log("Async reading completed!")
//     }
// })



//? SYNC WRITING

// let data = "WELCOME TO THE INTERNET"

// fs.writeFileSync('test.txt', data)


//? ASYNC WRITING

// fs.writeFile('test1.txt', data, (err) => {
//     if(err){
//         console.log("ERROR WRITING IN FILE");
//     }
//     else{
//         console.log("Writing complete!");
//     }
// })



//! HANDLING JSON


// let obj = {
//     name: "Sid",
//     networth: "$100M"
// }


//? OBJ TO STRING CONVERSION

// let parsedData = JSON.stringify(obj,null,2)

// fs.writeFile('test.json', parsedData, (err) => {
//     if(err){
//         console.log("ERROR")
//     }
//     else{
//         console.log("Writing JSON data successful!");
        
//     }
// })


//! COPYING DATA / DUPLICATING FILE

//? SYNC COPYING

// fs.copyFileSync('info.txt', 'rev.txt')


//? ASYNC COPYING

// fs.copyFile('info.txt', 'rev.txt', (err)=> {
//     if(err){
//         console.log("ERROR");
//     }
//     else{
//         console.log("Copying successful!");
        
//     }
// })


//? SIMILARLY WE CAN USE OTHER FUNCTIONS LIKE - RENAMING, DELETION(unlink)

//? RENAMING FILE
//? SYNC RENAMING

// fs.renameSync('test.json', 'test1.json')


//? ASYNC RENAMING

// fs.rename('test1.json', 'test.json', (err)=> {
//     if(err){
//         console.log("ERROR");
//     }else{
//         console.log("Renaming successful!");
//     }
// })


//? DELETING A FILE
//? SYNC DELETE

// fs.unlinkSync('test1.txt')


//? ASYNC DELETE

// fs.unlink('test.txt', (err)=> {
//     if(err){
//         console.log("Error")
//     }else{
//         console.log("Deletion successful!")
//     }
// })



//! TASK - Create a server, use the server to read the content from file and show on server.


// const http = require('http')
// const port = 8000

// let showData = fs.readFileSync('info.txt')

// http.createServer((req,res) => {
//     res.write("<h1>WELCOME USER</h1><br>")
//     res.end(showData)

// }).listen(port , () => {
//     console.log(`Server live at http://localhost:${port}`)
// })



//! STREAMS - For reading large files in small chunks. To perform file system operations in small chunks.
//? FOUR TYPES ARE THERE READSTREAM, WRITESTREAM
//? IN HOW MANY WAYS WE CAN REGISTER TO AN EVENT? 
//? NAME THE EVENTS USED IN THE READABLE STREAM - data event (to read file content)


//? READSTREAM

// let fs = require('fs')
// let data = ''
// let reader = fs.createReadStream('info.txt')

// reader.setEncoding("utf-8")

// reader.on('data', (chunk) => {
//     data += chunk
// })

// reader.on('end', ()=> {
//     console.log(data);
// })

// reader.on('error', (err)=>{
//     if(err){
//         console.log(err)
//     }
// })



//? WRITESTREAM

// let data = "mkcmkcmkcmkcmkcmkcmkcmkcmkcmkcmkcmkcmkcmkc"

// let writer = fs.createWriteStream("writestream.txt")

// writer.write(data, () => {
//     console.log('Writing done');
// })

// writer.end()
// writer.on('finish', () => {
//     console.log("Flushed out the memory");
// })

// writer.on('error', (err) => {
//     console.log(err);
// })



//? DUPLEX STREAM - first write then read


