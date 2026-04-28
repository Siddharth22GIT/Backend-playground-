const exp=require('express')
const app= new exp()

// const myLogger=(req,res,next)=>
// {
//     console.log("before login")
//     next()
//     console.log("after login")
// }

// app.use(myLogger)
// app.get('/',(req,res)=>{
//     console.log("Welcome")
//     res.send("Welcome")
// })
// app.listen(5000)

app.use((req,res,next)=>{
    console.log("request received")
});

app.get("/",(req,res)=>{
    const error= new Error("route error");
    error.statuscode=400;
    next(error);
});

app.use((error,req,res,next)=>{
    console.log(err,message);
    res.status(err,statuscode || 500).json({
        message:error.message
    })
});

app.listen(8000,()=>{
    console.log("server started");
});