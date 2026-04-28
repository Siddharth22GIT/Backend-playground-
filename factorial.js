import http from 'http'

const app = http
const port = 6990
app.createServer((req, res) => {
    var a = 1

    let factorial = (n) => {
        for(var i = n; i<=a; i--){
            fact*=i
        }
        return fact
    }
    res.write(`Factorial of the number is ${factorial(5)}`)
    res.end()
}).listen(port, () => {
    console.log(`Tool live at http://localhost:${port}`)
})