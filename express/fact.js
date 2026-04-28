const exp = require('express')
const port = 2121
const obj = new exp()
const encode = exp.urlencoded({extended: true})

function factorial(n){
    let fact = 1;
    for(let i = 1; i<=n; i++){
        fact *= i;
    }
    return fact
}

obj.get('/', (req,res) => {
    res.sendFile(__dirname+'/factinput.html')

})

obj.listen(port, (req,res) => {
    console.log(`Server live at http://localhost:${port}`);
})

obj.post('/factorial',encode, (req,res) => {
    let f = req.body.n
    let result = factorial(f)

    res.send(`Factorial of the number is: ${result}`)
})




