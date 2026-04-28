import express from "express";
const app = express();
const PORT = 2323;

//assign role and user
const users = {
    raj: {rold: "admin"},
    sahil: {role: "teacher"},
    ram: {role: "student"}
}

//grant permissions

const permissions = {
    admin: ['dashboard', 'user', 'profile'],
    teacher: ['dashboard'],
    student: ['profile']
}

const getUser = (req, res, next) => {
    const username = req.query.user;
    if(!username || !users[username]){
        return res.send("User not found");
    }

    req.users = users[username];
    next();
};

app.use(getUser);


//check access - rbac middleware
const checkAccess = (page) => (req,res,next) => {
    const role = (req,res,next) =>{
        const role = req.user.role;
        if(permission[role].include(page)){
            next();
        }else{
            req.send("Access not found");
        }
    }
}

//route
app.get('/dashboard', checkAccess("dashboard"), (req,res) => {
    res.send("WELCOME TO DASHBOARD")
});

app.get('/users', checkAccess("users"), (req,res) => {
    res.send("USER MANAGEMENT SYSTEM")
})

app.get('profile', checkAccess("profile"), (req,res) => {
    res.send("STUDENT PROFILE PAGE")
})

app.listen(PORT, () => {
    console.log(`App live at http://localhost:${PORT}`);
    
})

