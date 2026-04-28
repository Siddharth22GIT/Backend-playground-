const http = require('http')
const url = require('url')
http.createServer((req, res) => {
    const data = url.parse(req.url,true)
    // console.log(name.query)
    // const name = data.query.name

    // if(req.url == '/about'){
    //     console.log("About page working")
    //     res.write("This page's source code will tell you about how a server can be started")
    // }else if(req.url == '/home'){
    //     console.log("Home page working")
    //     res.write("Hello paji")
    // }
    // res.write("Hello "+name+", Welcome!")


    //! CALCULATOR
    //  const a = Number(data.query.a)
    //  const b = Number(data.query.b)
    
    //  const op = data.query.op

    // if(op == 'add'){
    //     res.write("SUM "+(a+b));
    // }
    // if(op == 'sub'){
    //     res.write("SUB "+(a-b));
    // }
    // if(op == 'mul'){
    //     res.write("MUL "+(a*b));
    // }
    // if(op == 'div'){
    //     res.write("DIV "+(a/b));
    // }
    res.end();
}).listen(2822);

