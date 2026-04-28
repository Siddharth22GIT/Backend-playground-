const express = require('express')
const app = new express()
const port = 3242
const encoded = express.urlencoded({extended:true})

app.get('/', (req,res) =>{
    res.sendFile(__dirname+'/inputuser.html')
})

let checkUser =(req,res,next) => {
    let role = req.body.role
    if(role == "admin"){
        console.log(`Namaskar Maalik`);
    }else{
        console.log('Nikal jaa beta');
        
    }
}

app.post('/auth', encoded,(req,res) => {
    role  = req.body.role
    res.redirect('/home')
})

app.get('/home', checkUser, (req,res) => {
    res.sendFile(__dirname+'/sample.html')
})

app.listen(port, () => {
    console.log(`Server live at http://localhost:${port}`);
})