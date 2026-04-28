import events from 'events'
import EventEmitter from 'events'

//! Before creating an instance you can set a default eventlistener count 
EventEmitter.defaultMaxListeners = 50

const myEmitter = new EventEmitter()

myEmitter.on('greet', (name, Class, rollno)=> {
    console.log("Hello!", name, "from class:", Class,"roll no:", rollno)
})

myEmitter.emit('greet',"Siddhart","K24HK",55)

myEmitter.once('greeto', (data)=>{
    console.log(data)
})

myEmitter.emit('greeto')
//! YOU CAN ONLY USE THE EVENT ONCE IF YOU'VE DEFINED IT TO EMIT ONCE
myEmitter.emit('greeto')

let welcome = (msg)=> {
    console.log(msg)
}
myEmitter.on('greeto', welcome)
myEmitter.emit('greeto',"Welcome to 2026")

// myEmitter.removeListener('greeto', welcome)
// myEmitter.emit('greeto', "welcome to 2026")

//? By default you can emit a function 10 times. So for emitting it more than 10 times we can use a loop.

myEmitter.setMaxListeners(15)

for(let i = 0; i<11; i++){
    myEmitter.on('greeto', ()=> {
        console.log(`Listener ${i} listening`)
    })
}

myEmitter.emit('greeto',"Hello")
console.log(myEmitter.getMaxListeners())

console.log(myEmitter.eventNames())

//! INTRO TO  - REPL - Read evaluate print loop

