const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.use(express.static(path.join(__dirname, "views")));

/* DEFAULT ROUTE */
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "login.html"));
});

/* routes */
app.use("/auth", require("./routes/auth"));

app.use("/employees", require("./routes/employees"));
app.use("/tasks", require("./routes/tasks"));
app.use("/attendance", require("./routes/attendance"));
app.use("/salary", require("./routes/salary"));

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
