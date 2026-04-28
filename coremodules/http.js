//! Creating a server
console.log("Starting a server")

import http from 'http'
var app = http
const port = 2822

app.createServer((req, res) => {
    res.writeHead(200, {"content-type":"text/html"})

    res.write("<h1>Hello INTERNET</h1><br>")

    let add =  (a,b) => {
        return a + b
    }
    res.write(`The sum of numbers is: ${add(3,4)} <br>`)

    var a = 100
    res.write(a.toString() + "<br>")
    res.end("Server created")
}).listen(port, () => {
    console.log(`Server live at http://localhost:${port}`)
})

//? local host:2822 or 127.0.0.1:2822

