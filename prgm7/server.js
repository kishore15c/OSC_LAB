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

app.post("/add", async (req, res) => {
  try {
    await Employee.create({
      empid: req.body.empid,
      name: req.body.name,
      department: req.body.department,
    });
    res.redirect("/view");
  } catch (err) {
    res.send(err);
  }
});

app.get("/view", async (req, res) => {
  const employee = await Employee.find();
  let result = `
    <table>
    <tr>
    <th>Employee ID</th>
    <th>Name</th>
    <th>Department</th>
    </tr>
    </table>
    `;
  employee.forEach((emp) => {
    result += `
        <tr>
        <td>${emp.empid}</td>
        <td>${emp.name}</td>
        <td>${emp.department}</td>
        <td> <a href="/delete/${emp._id}">delete</a></td>
        </tr><br>
        `;
  });
  result += `
  </table>`;
  res.send(result);
});

app.get(`/delete/:id`, async (req, res) => {
  try {
    await Employee.findByIDAndDelete({ empid: req.query.id });
    res.redirect("/view");
  } catch (err) {
    console.log(err);
  }
});
app.listen(3000, () => {
  console.log("server is running in 3000 port");
});
