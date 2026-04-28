const fs = require("fs").promises
const writedata = async()=> {
    try{
        await fs.writeFile("example.txt", "New file created", "utf-8")
        console.log("File created")
    }
    catch(err){
        console.log(err)
    }
}
writedata()

