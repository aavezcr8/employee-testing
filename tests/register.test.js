const request = require("supertest");
const express = require("express");
const bodyParser = require("body-parser");

// dummy app
const app = express();
app.use(bodyParser.json());

// mock register route
app.post("/auth/register", (req, res) => {
  const { username, password, email, contact } = req.body;

  if (!username || username.trim() === "")
    return res.status(400).send("Username cannot be empty");

  if (!password || password.trim() === "")
    return res.status(400).send("Password cannot be empty");

  if (!email || email.trim() === "")
    return res.status(400).send("Email cannot be empty");

  if (!contact || contact.trim() === "")
    return res.status(400).send("Contact number cannot be empty");

  res.send("Registration Successful");
});

describe("User Registration Unit Testing", () => {

  // TC01
  test("Register with valid details", async () => {
    const res = await request(app).post("/auth/register").send({
      username: "emp1",
      password: "123",
      email: "emp1@gmail.com",
      contact: "9876543210"
    });

    expect(res.text).toBe("Registration Successful");
  });

  // TC02
  test("Register with empty username", async () => {
    const res = await request(app).post("/auth/register").send({
      username: "",
      password: "123",
      email: "emp@gmail.com",
      contact: "9876543210"
    });

    expect(res.text).toBe("Username cannot be empty");
  });

  // TC03
  test("Register with empty password", async () => {
    const res = await request(app).post("/auth/register").send({
      username: "emp2",
      password: "",
      email: "emp2@gmail.com",
      contact: "9876543210"
    });

    expect(res.text).toBe("Password cannot be empty");
  });

  // TC04
  test("Register with empty email", async () => {
    const res = await request(app).post("/auth/register").send({
      username: "emp3",
      password: "123",
      email: "",
      contact: "9876543210"
    });

    expect(res.text).toBe("Email cannot be empty");
  });

  // TC05
  test("Register with empty contact", async () => {
    const res = await request(app).post("/auth/register").send({
      username: "emp4",
      password: "123",
      email: "emp4@gmail.com",
      contact: ""
    });

    expect(res.text).toBe("Contact number cannot be empty");
  });

});