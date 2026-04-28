const fs = require("fs")

// fs.readFile("first.json", "UTF-8", (err,data) => {
//     if(err){
//         console.log("Error");
//     }else{
//         console.log(data);
//     }
// });


const student = {
    name: "Meet",
    rollno: 24,
    section: "HK"
};


fs.writeFile("student.json",JSON.stringify(student,["name","section"],2),(err) => {
    if(err){
        console.log("Error")
    }else{
        console.log("Data added successfully")
    }
})


fs.readFile("student.json", "UTF-8", (err,data) => {
    if(err){
        console.log("Error");
    }else{
        console.log(data);
    }
});


const newStudent = {
    name: "JSON", 
    rollno: 134,
    section: "SN"
};



fs.readFile("student.json", "UTF-8", (err,data) => {
    if(err) throw err
    let users = JSON.parse(data)
    
    users.push({
        name: 'New User', 
        class: 'HK',
        rollno: 30,
        country: "India"
    })

    fs.writeFile('data.json', JSON.stringify(users,null,2), (err) => {
        if(err) throw err;
        console.log("User added successfully")
    })
});

// const filedata  = JSON.parse(newStudent)
// filedata.push(newStudent)

// fs.writeFile("student.json", JSON.stringify(filedata,null,4), (err) => {
//     if(err){
//         console.log("Error")
//     }else{
//         console.log("Append successfull")
//     }
// })

// const filedata = fs.readFile("student.json",JSON.parse(student))
// fs.appendFile("student.json"),JSON.stringify(newStudent,null,12), (err) => {
//     if(err){
//         console.log("Error")
//     }else{
//         console.log("File appended successfully")
//     }
// }

