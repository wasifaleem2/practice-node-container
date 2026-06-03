const express = require("express");
const cors = require("cors");
require('dotenv').config();

const secretPass = process.env.SECRET_PASS || "";

const app = express();
const PORT = 5002;

app.use(cors());

const data = {
  1: { id: 1, name: "Wasif", role: "Developer" },
  2: { id: 2, name: "Ahsan", role: "Developer" },
  3: { id: 3, name: "Saeen", role: "Developer" },
  4: { id: 4, name: "Burhan", role: "Developer" },
  5: { id: 5, name: "Arham", role: "Developer" },
  6: { id: 6, name: "Rao", role: "Developer" },
  7: { id: 7, name: "Farhan", role: "Developer" },
};

// API route
app.get('/', (req, res) => {
  res.json({
    message: 'Assalamualikum...',
    version: '1.0.0',
    environment: {secretPass}
  })
})

app.get("/api/data/:id", (req, res) => {
  const id = req.params.id;
  if (data[id]) {
    res.json(data[id]);
  } else {
    res.status(404).json({ error: "Data not found" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
