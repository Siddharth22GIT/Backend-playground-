const fs = require('fs')

const readStream = fs.createReadStream('input.txt', 'utf-8')

readStream.on('data', (chunk)=> {
    console.log("Received chunk:\n",chunk)
})

readStream.on("end", ()=> {
    console.log('Finished finding file');
})

readStream.on("error", (err) => {
    console.log("Error: ", err)
})