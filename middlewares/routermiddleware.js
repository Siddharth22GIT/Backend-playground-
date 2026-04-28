const express = require('express')
const app = new express()
const router = express.Router()
// const router1 = express.Router()
const port = 3422

let rou1 = (req,res,next) => {
    console.log("Running for home page");
    next()
}

let rou2 = (req,res,next) => {
    console.log("Running for profile page");
    next() 
}

router.get('/home',rou1, (req,res) => {
    res.send(`<h1>Home page</h1>`)
})

router.get('/profile',rou2, (req,res) => {
    res.send(`<h1>Profile page</h1>`)
})

app.use('/admin', router)
// app.use('/user', router1)

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
})