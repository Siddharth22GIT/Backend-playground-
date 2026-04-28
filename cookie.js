import express from "express"
import cookieParser from "cookie-parser";
const app =express();

app.use(cookieParser());

app.get("/",(req,res) => {
    res.cookie("name","Rahul");
    res.send("cookie set!");
});

app.listen(8080,() =>{
    console.log("server is running");
});

app.get("/read",(req,res) => {
    res.cookie("name","Prince");
    res.send("cookie set!");
});

app.get("/delete",(req,res) => {
    res.clearCookie("name");
    res.send("cookie deleted!");
});

app.listen(8080,() =>{
    console.log("server is running");
});


//! A cookie parser is a middleware used to read cookies in the server. 
//? Cookies are stored in the browser meanwhile cookieparser used in the server application 