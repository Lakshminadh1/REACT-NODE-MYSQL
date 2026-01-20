const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(bodyParser.json());


const SECRET_KEY = "laskhminadhmattupalli"

// my sql root connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", 
  database: "employee_db"
});

db.connect(err => {
  if (err) {
    console.error("❌ MySQL connection error:", err.message);
    return;
  }
  console.log("✅ MySQL Connected successfully");
});

// create employee table
app.get("/create-table", (req, res) => {
  const sql = `
    CREATE TABLE IF NOT EXISTS employees (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255),
      email VARCHAR(255) UNIQUE,
      password VARCHAR(255),
      designation VARCHAR(255),
      salary DECIMAL(10,2)
    )
  `;
  db.query(sql, (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send("❌ Error creating table");
    }
    res.send("✅ Employees table created");
  });
});

// register page or signup page
app.post("/register", async (req, res) => {
  const { name, email, password, designation, salary } = req.body;
  try{
    const hashedpassword = await bcrypt.hash(password,10); 
  

  const sql = "INSERT INTO employees (name, email, password, designation, salary) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, email, hashedpassword, designation, salary], (err) => {
    if (err) {
      console.error(err);
      return res.status(400).json({ message: "Email already exists or DB error" });
    }
    res.status(200).json({ message: "Employee registered successfully" });
  });
}
catch (err) {
  console.error(err);
  res.status(500).json({message : "server error"})

}
});

//login page 


app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM employees WHERE email = ?";
  db.query(sql, [email],async (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }
    if (result.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    const user = result[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid)
      return res.status(401).json({ message: "Incorrect password" });
    

    // jwt token

    const token = jwt.sign(
      {id : user.id, email : user.email},
      SECRET_KEY
    );
    res.status(200).json({
      message:"login successfully",token,
      user : {id: user.id, name : user.name , email: user.email}
    });


  });
});




// middleware for login

const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token)
     return res.status(403).json({ message: "Token required" });

  jwt.verify(token.split(" ")[1], SECRET_KEY, (err, decoded) => {
    if (err) {
      console.error(err)
      return res.status(401).json({ message: "Invalid or expired token" });
    }
    req.user = decoded;
    next();
  });
};


// gel all employee details  it is only accessed for login users only
app.get("/employees", verifyToken , (req, res) => {
  const sql = "SELECT * FROM employees";
  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(result);
  });
});

// update employee
app.put("/employee/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, designation, salary } = req.body;
  const sql = "UPDATE employees SET name=?, email=?, designation=?, salary=? WHERE id=?";
  db.query(sql, [name, email, designation, salary, id], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json({ message: "Employee updated successfully" });
  });
});

// delete employee
app.delete("/employee/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM employees WHERE id=?";
  db.query(sql, [id], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json({ message: "Employee deleted successfully" });
  });
});

const PORT = 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
