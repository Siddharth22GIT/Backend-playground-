const express = require('express')
const app = new express()
const port = 2323

const myLogger = (req,res,next) => {
    console.log("Before login");
    next()
    console.log("After login");
}

app.use(myLogger)

app.get('/', (req, res) => {
    console.log("WELCOME");
    res.send("WELCOME")
})

app.listen(port, () => {
    console.log(`Server live at http://localhost:${port}`);
})

