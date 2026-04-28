// const express=  require('express')
import express from 'express'
// const cookieParser= require('cookie-parser')
import cookieParser from 'cookie-parser'
const app = express()
app.use(cookieParser())

app.get("/set",(req,res)=>{
    res.cookie("name","John Doe")
    res.send("Cookie has been set")
})

app.get("/get",(req,res)=>{
    let name= req.cookies.name
    console.log(name)
    res.send("Cookie value: "+name)
})
app.listen(3000,()=>{
    console.log("Server is running on http://localhost:3000")
})

// diffrence between cookie and cookie parser
// cookie
// 1. a small of data store in the broswer
// 2. cookies are stored in browser or client 



// cookie parser
// 1. a middle ware used to read cookies in the server
// 2. cookie parser is used in the server application