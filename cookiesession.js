import express from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

const app = express();

app.use(cookieParser());

app.use(
  session({
    secret: "my-secret-key",
    resave: false,
    saveUninitialized: true,
  })
);

app.get("/", (req, res) => {
  res.send(`
        <h2>Cookie & Session Demo </h2>
        <a href="/set-cookie">Set Cookie</a><br>
        <a href="/get-cookie">Get Cookie</a><br><br>
        <a href="/set-session">Set Session</a><br>
        <a href="/get-session">Get Session</a>
    `);
});


app.get("/set-cookie", (req, res) => {
 res.cookie("username", "Rohit", { maxAge: 10000 }); // expires in 10 sec
 res.send("Cookie set for 10 seconds!");
});

app.get("/get-cookie", (req, res) => {
  const user = req.cookies.username;

  if (user) {
    res.send(`Cookie found: ${user}`);
  } else {
    res.send("No cookie found.");
  }
});

app.get("/set-session", (req, res) => {
 if (!req.session.views) {
 req.session.views = 1;
 } else {
 req.session.views++;
 }
 res.send(`Session views count: ${req.session.views}`);
});


app.get("/get-session", (req, res) => {
  if (req.session.user) {
    res.send(`Session found: ${req.session.user}`);
  } else {
    res.send("No session found.");
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});