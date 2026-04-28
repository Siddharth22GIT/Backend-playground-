const express = require('express')
const app = new express()
const port = 2235

//! 1st WAY
let log = (req,res,next) => {
    console.log(`First security check passed! ${req.method}`);
    next()
}
app.use(log)


//! 2nd WAY
app.use((req,res,next) =>{
    console.log(`Second check passed! ${req.url}`);
    next()  
})



app.get('/hero', (req,res) => {
    res.send(`<h1>Application level middleware</h1>`)
})

app.listen(port, () => {
    console.log(`Server live at http://localhost:${port}/hero`);
})

