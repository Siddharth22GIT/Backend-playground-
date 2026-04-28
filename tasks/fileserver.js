const express = require('express')
const fs = require('fs')
const app = new express()
const encoded = express.urlencoded({extended:true})
const port = 4342

app.get('/', (req,res) => {
    res.sendFile(__dirname+'/fileserver.html')
})
app.listen(port, () => {
    console.log(`Server live at http://localhost:${port}`)
})

app.post('/data', encoded,(req,res) => {
    let content = req.body.file
    fs.readFile(content,(err,data) => {
        if(err){
            res.send(err)
        }else{
            fs.writeFile('file.txt',data,(err)=> {
                if(err){
                    res.send(err)
                }else{
                    res.send(`File has been written. Content is <br><br> ${data}`)
                }
            })
        }
    })
})
