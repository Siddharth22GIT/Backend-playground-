const fs = require('fs');

const writestream = fs.createWriteStream("output.txt");;

writestream.write("Hello node.js Stream\n");
writestream.write("Writing more data...");
writestream.end("Done writing...")


writestream.on('finish', () => {
    console.log("All data written successfully");
})


writestream.on('error', (err) => {
    console.log("Error", err)
})