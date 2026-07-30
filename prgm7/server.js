const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(
  express.urlencoded({
    extended: true,
  }),
);
mongoose
  .connect("mongodb://localhost:27017/EmployeeDB")
  .then(() => {
    console.log("connected to database");
  })
  .catch((err) => {
    console.log(err);
  });

const employeeSchema = new mongoose.Schema({
  empid: String,
  name: String,
  department: String,
});
const Employee = mongoose.model("Employee", employeeSchema);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.listen(3000, () => {
  console.log("server is running in 3000 port");
});

app.post("/add", async (req, res) => {
  try {
    await Employee.create({
      empid: req.body.empid,
      name: req.body.name,
      department: req.body.department,
    });
    console.log("data inserted");
  } catch (error) {
    res.send(err);
  }
});
