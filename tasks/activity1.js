const http = require('http')
const port = 3833

http.createServer((req,res) => {
    if(req.url == '/'){
        const currentDate = new Date()

        res.write("CURRENT DATE: ")
        res.write(currentDate.toString())
    }
    else if(req.url == '/home'){
        res.write("<h1>Welcome to Home Page</h1>")
    }
    else if(req.url == '/about'){
        res.write("<p>We are a bunch of thugs!</p>")
    }
    else if(req.url == '/contact'){
        res.write("<p>Contact us here!</p>")
    }

    res.end()
}).listen(port, () => {
    console.log(`Server live at http://localhost:${port}`);
    
})