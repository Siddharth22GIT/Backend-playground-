import fs from 'fs'
const file = fs
import promises from 'fs'

const a = promises

a.writeFile("Hello.txt", "New file createed","utf-8")
.then(console.log("File created successfully"))
.catch((err)=> console.log(err))


// a.readFile("sample.txt", "utf-8")
// .then((data) => console.log(data))
// .catch((err)=> console.log(err))