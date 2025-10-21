const express = require("express");
const app = express();
const port = 3000;

app.use(express.static(__dirname));
app.use(express.json());

app.post("/login", (req, res) => {
  const { kode, pin } = req.body;
  console.log("Data login diterima:", kode, pin);
  
  if (kode === "1001" && pin === "1234") {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

app.listen(port, () => console.log(`Server jalan di http://localhost:${port}`));
const express = require("express");
const app = express();
const port = 3000;

app.use(express.static(__dirname));
app.use(express.json());

app.post("/login", (req, res) => {
  const { kode, pin } = req.body;
  console.log("Data login diterima:", kode, pin);
  
  if (kode === "1001" && pin === "1234") {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

app.listen(port, () => console.log(`Server jalan di http://localhost:${port}`));
