// import http from 'http'
// const app = http
// const port = 3333

// app.createServer((req, res) => {
//      var a = 1
//     let factorial = (n) => {
//         for(var i = n; i<=a; i--){
//             fact*=i
//         }
//         return fact
//     }
//     if(req.url == '/home'){
//         res.writeHead(200, {"content-type":"text/html"})
//         res.write(`<h1>Home</h1>`)
//         res.end()
//     }
//     else if(req.url == '/profile'){
//         res.writeHead(200, {"content-type":"text/html"})
//         res.write(`<h1>Profile</h1>`)
//         res.end()
//     }
//     else if(req.url == '/fact'){
//         res.writeHead(200, {"content-type":"text/html"})
//         res.write(`Factorial of the number is ${factorial(5)}`)
//         res.end()
//     }
//     else{
//         res.writeHead(200, {"content-type":"text/html"})
//         res.write(`<h1>Dashboard</h1> <br>
//             <a href = '/home'>Home</a><br>
//             <a href = '/profile'>Profile</a>`)
//         res.end()
//     }
// }).listen(port, () => {
//     console.log(`Page live at http://localhost:${port}`)
// })



//! PERFORMING OPERATION OF THE USER INPUTS

// 127.0.0.1:3000/?n1=10&n2=20

// const http = require('http')
// const url1 = require('url')
// const port = 2822

// http.createServer((req, res) => {
//     const data = url1.parse(req.url,true)
//     console.log(data);
//     var n1 = data.query.n1
//     var n2 = data.query.n2
//     res.end(`n1 is ${n1} and n2 is ${n2}`)
// }).listen(port, () => {
//     console.log(`Server live at http://localhost:${port}`);  
// })