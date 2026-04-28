const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
const dbName = "studentDB";

let db;

// Connect DB once
async function connectDB() {
  await client.connect();
  db = client.db(dbName);
  console.log("MongoDB Connected");
}
connectDB();

// 👉 CREATE
app.post("/students", async (req, res) => {
  const students = db.collection("students");
  const result = await students.insertOne(req.body);
  res.json(result);
});

// 👉 READ
app.get("/students", async (req, res) => {
  const students = db.collection("students");
  const data = await students.find().toArray();
  res.json(data);
});

// 👉 UPDATE
app.put("/students/:id", async (req, res) => {
  const students = db.collection("students");
  const result = await students.updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: req.body }
  );
  res.json(result);
});

// 👉 DELETE
app.delete("/students/:id", async (req, res) => {
  const students = db.collection("students");
  const result = await students.deleteOne({
    _id: new ObjectId(req.params.id),
  });
  res.json(result);
});

app.listen(3000, () => console.log("Server running on port 3000"));