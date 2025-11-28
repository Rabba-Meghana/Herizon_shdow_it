const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// allow json
app.use(express.json());

// allow form encoded
app.use(express.urlencoded({ extended: true }));

// allow raw text
app.use(express.text());

app.get("/test", (req, res) => {
  res.json({ success: true, message: "GET works" });
});

app.post("/api/analyze", (req, res) => {
  const inputText =
    req.body?.input ||
    req.body ||
    req.query?.input ||
    "";

  res.json({
    ok: true,
    received: inputText,
  });
});

app.listen(5050, () => {
  console.log("Backend running on http://localhost:5050");
});
