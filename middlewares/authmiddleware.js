const express = require('express')
const app = new express()
const port = 3543

let fake = {
    id: 1,
    name: "Meet",
    role: "admin"
}

let auth = (req,res,next) => {
    if(fake.role == "admin"){
        console.log(`Authenticated`);
    }else{
        console.log(`Chal BSDK!`)
    }
}

app.get('/home', auth, (req,res) => {
    res.sendFile(__dirname+'/sample.html')
})

app.listen(port, () => {
    console.log(`Server live at http://localhost:${port}/home`);
})

