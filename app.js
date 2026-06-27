
const fs = require('fs')
const express = require('express');
const app = express();
app.use(express.json())

app.get("/api/v1/students", (req, res) => {
    res.status(200).json({ 
        status: 'success', 
        message: "students data is comed",
        data : JSON.parse(fs.readFileSync('./data/students.json'))
    })
}) 

module.exports = app 