const fs = require("fs")
const zlib = require("zlib");

const readStream = fs.createReadStream('input.txt')
const writeStream = fs.createWriteStream('input.txt.gz')
const gzib = zlib.createGzip();

readStream
// FOR COMPRESSION
    .pipe(gzib) 
//FOR DECOMPRESSION
    //!  pipe(gunzip)

    .pipe(writeStream)
    .on("finish", () => console.log("File compressed successfully"))
