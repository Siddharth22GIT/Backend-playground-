import express from 'express'
import helmet from 'helmet'

const app = express()

app.get('/home', (req,res) => {
    res.send("Welcome to home page");
})

app.listen(2323, () => {
    console.log(`App listening at http://localhost:2323`);
    
}) 