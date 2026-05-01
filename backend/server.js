const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected..."))
    .catch(err => console.log("Database Error:", err));

app.get('/', (req, res) => res.send("Clothing Store API Running"));

app.get('/test', (req, res) => {
    res.send("The backend is alive and talking to the database!");
});

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));