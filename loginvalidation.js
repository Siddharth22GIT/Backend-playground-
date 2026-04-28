const http = require('http')
const url = require('url')

http.createServer((req, res) => {
    const data = url.parse(req.url, true);
    const name = data.query.name;
    const passwd = data.query.passwd;

    function validate(){
        if(name == "Sid" && passwd == "123"){
            res.write("LOGIN SUCCESSFUL \n")
        }else{
            res.write("LOGIN FAILED \n")
        }
    }
    res.write(
        "<button onclick=(validate())>Login</button>"
    )
    res.end();
}).listen(2822);