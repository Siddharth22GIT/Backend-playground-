// const http = require('http')
// const fs = require('fs')
// const port = 2822

// let data = fs.readFileSync('info.txt')

// http.createServer((req,res) => {
//     res.write("<h1>THIS IS A NODE SERVER</h1>")
//     res.end(data)
// }).listen(port, ()=> {
//     console.log(`Server running at http://localhost:${port}`);
// })


// const fs = require('fs')
// const http = require('http')
// const data = "PADHLE GAJJU!"

// fs.writeFile('Padhle.txt', data, (err) => {
//     if(err){
//         console.log("Error writing in file");
//     }else{
//         console.log("File write successful");
//     }
// })


// let showData = fs.readFile('Padhle.txt', 'utf-8', (err,data) => {
//     if(err){
//         console.log(err); 
//     }else{
//         console.log(data)
//     }
// })

// const port = 6969

// http.createServer((req, res) => {
//     res.write("Agaye apni maut ka tamasha dekhne")
//     res.end(showData)
// }).listen(port, () => {
//     console.log(`Server running at http://localhost:${port}`);
// })



//! Transferring the data from one file to another

// let fs = require('fs')
// let reader = fs.createReadStream('Padhle.txt')
// let writer = fs.createWriteStream('copy.txt')

// reader.pipe(writer) //Transfer the data
// reader.unpipe(writer) // Create an empty file without copying the data


//! COMPRESSION-DECOMPRESSION - Transformable streams

//? COMPRESSION
// let zlib = require('zlib')
// const fs = require('fs')

// let reader = fs.createReadStream('copy.txt')
// let writer = fs.createWriteStream('copy.txt.gz')

// let gzip = zlib.createGzip()
// reader.pipe(gzip).pipe(writer)


//? DECOMPRESSION
// let zlib = require('zlib')
// let fs = require('fs')

// let reader = fs.createReadStream('copy.txt.gz')
// let writer = fs.createWriteStream('copydecompress.txt')

// let gzip = zlib.createGunzip()
// reader.pipe(gzip).pipe(writer)



//? CREATE BROTLI COMPRESS AND DECOMPRESS

// let zlib = require('zlib')
// const fs = require('fs')

// let reader = fs.createReadStream('copy.txt')
// let writer = fs.createWriteStream('copy.txt.gz')

// let gzip = zlib.createBrotliCompress()
// reader.pipe(gzip).pipe(writer)



//? BROTLI DECOMPRESS

// let zlib = require('zlib')
// let fs = require('fs')

// let reader = fs.createReadStream('copy.txt.gz')
// let writer = fs.createWriteStream('copydecompress.txt')

// let gzip = zlib.createBrotliDecompress()
// reader.pipe(gzip).pipe(writer)


//? CREATE DEFLATE AND INFLATE

// let zlib = require('zlib')
// let fs = require('fs')

// let reader = fs.createReadStream('copy.txt.gz')
// let writer = fs.createWriteStream('copydecompress.txt')

// let gzip = zlib.createDeflate()
// reader.pipe(gzip).pipe(writer)


//? CREATE INFLATE

// let zlib = require('zlib')
// let fs = require('fs')

// let reader = fs.createReadStream('copy.txt.gz')
// let writer = fs.createWriteStream('copydecompress.txt')

// let gzip = zlib.createInflate()
// reader.pipe(gzip).pipe(writer)



