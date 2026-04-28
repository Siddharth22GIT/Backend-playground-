const EventEmitter=require('events');
const fs = require('fs');
const em= new EventEmitter();
// const eventcount={
// userlogin:0,
// userPurchase:0,
// userlogout:0
// };

//try catch check if exists then weitefile syync

try{
    if(fs.existsSync("counter.json"))
    {
        const eventdata=fs.readFileSync("counter.json","utf-8");
        eventcount=JSON.parse(eventdata);
    }
    else
    {
        console.log("error")
    }
}
catch{
    console.log("No file exists")
}

function counter(){
    fs.writeFile("counter.json",JSON.stringify(eventcount,null,2),(err)=>
    {
        if(err)
                {
                    console.log("Error");
                }
                else{
                    console.log("content added")
                }
    })
}

em.on("Userlogin",(name)=>{
    console.log("Welcome",name);
    eventcount.userlogin++;
    counter();
   
});

em.on("Userpurchase",(item)=>{
    console.log("Purchased",item)
    eventcount.userpurchase++;
    counter();
 
});

em.on("Userlogout",(name)=>{
    console.log("Logged out by",name);
    eventcount.userlogout++;
    counter();
   
});

em.emit("Userlogin","Nangam");
em.emit("Userpurchase","Notebook");
em.emit("Userlogout","Nangam")


fs.readFile("counter.json","UTF-8",(err)=>
{
    if(err)
    {
        console.log("errpr")
    }
    else{
        console.log(eventcount)
    }
})