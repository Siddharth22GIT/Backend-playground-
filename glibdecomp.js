const fs = require("fs")
const zlib = require("zlib");

// const readStream = fs.createReadStream('input.txt.gz')
// const writeStream = fs.createWriteStream('output.txt')
// const gzib = zlib.createGunzip();

// readStream 
//     .pipe(gzib)
//     .pipe(writeStream)
//     .on("finish", () => console.log("File decompressed successfully"))



//? METHOD 2
const decompressStream = fs.createReadStream("input.txt.deflate")
    .pipe(zlib.createInflate())
    .pipe(fs.createWriteStream('output.txt'))


decompressStream.on('finish', ()=> {
    console.log("Decompression finished! File restored as output.txt")
    
})

decompressStream.on('error', (err) => {
    console.error("Decompression error: ", err) 
})