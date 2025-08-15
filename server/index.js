const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const userModel = require("./models/Users");

const app = express();
app.use(cors());
app.use(express.json()); // If we do not write this then whenever there is data sent from frontend to backend it will throw an error. But since we have written this it will first convert into json format then send.

mongoose
  .connect("mongodb://127.0.0.1:27017/CRUD")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// API

app.post("/createUser", (req, res) => {
  userModel
    .create(req.body)
    .then((user) => res.json(user))
    .catch((err) => res.json(err));
});

// API for showing data on Screen
app.get("/", (req, res) => {
  userModel
    .find({})
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});
// Api for getting user id for updating

app.get("/getUser/:id", (req, res) => {
  const id = req.params.id;
  userModel
    .findById({ _id: id })
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});

// Api for updating the user record
app.put("/updateUser/:id", (req, res) => {
  const id = req.params.id;
  userModel
    .findByIdAndUpdate(
      { _id: id },
      { name: req.body.name, email: req.body.email, age: req.body.age }
    )

    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});

// APi for deleting

app.delete("/deleteUser/:id", (req, res) => {
  const id = req.params.id;
  userModel
    .findByIdAndDelete({ _id: id })
    .then((deletedUser) => res.json(deletedUser))
    .catch((err) => console.log(err));
});

// Server Port
app.listen(process.env.PORT || 1000, () => {
  console.log("server is running");
});
