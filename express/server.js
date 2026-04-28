const express = require('express')
const app = new express()
const port = 2822

app.get('/', (req,res) => {
    res.send("Hello I am express");
})

app.get('/greetings', (req,res) => {
    res.sendFile(__dirname+'/first.html')
})

app.listen(port, () => {
    console.log(`Server live at http://localhost:${port}`);
})


