const exp = require('express')
const obj = new exp()
const port = 2929
const encode = exp.urlencoded({extended: true})

obj.get('/login', (req,res) => {
    res.sendFile(__dirname+'/formget.html')
})

obj.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
})

let details = {
    username: "username",
    password: 123
}

obj.get('/loginpost', (req,res)=> {
    res.sendFile(__dirname+'/formpost.html')
})

obj.post('/formdetailspost', encode, (req,res) => {
    let uname = req.body.n1
    let pwd = req.body.n2
    details.username = uname
    details.password = pwd

    res.send(details)
})

obj.get('/formdetails', (req, res) => {
    let uname = req.query.n1
    let pwd = req.query.n2
    details.username = uname
    details.password = pwd

    res.send(details)
})

obj.get('/', (req,res) => {
    res.send(`<a href="/login">formget</a> <br> <a href="/loginpost">formpost</a>`)
})