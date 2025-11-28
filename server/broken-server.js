const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Dynamic analysis logic
function analyzeSecurityData(text) {
  let score = 30;

  if (text.includes("Critical") || text.includes("High") || text.includes("ALRT")) {
    score += 40;
  }
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Dynamic analysis logic
function analyzeSecurityData(text) {
  let score = 30;

  if (text.includes("Critical") || text.includes("High") || text.includes("ALRT")) {
    score += 40;
  }

  if (text.includes("unknown IP") || text.includes("Failed login") || text.includes("suspicious")) {
    score += 20;
  }

  if (text.includes("OAuth") || text.includes("permissions")) {
    score += 10;
  }

  if (score > 100) score = 100;

  return {
    input_summary: text.slice(0, 200),
    risk_scoring: {
      risk_score: score,
      risk_level:
        score > 80 ? "Critical"
        : score > 60 ? "High"
        : score > 40 ? "Medium"
        : "Low",
    },
    message: "Dynamic scoring based on text analysis",
  };
}

// API endpoint
app.post("/api/analyze", (req, res) => {
  const inputText = req.body.input || "";
  const response = analyzeSecurityData(inputText);
  res.json(response);
});

// Start server
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});

  if (text.includes("unknown IP") || text.includes("Failed login") || text.includes("suspicious")) {
    score += 20;
  }

  if (text.includes("OAuth") || text.includes("permissions")) {
    score += 10;
  }

  if (score > 100) score = 100;

  return {
    input_summary: text.slice(0, 200),
    risk_scoring: {
      risk_score: score,
      risk_level:
        score > 80
          ? "Critical"
          : score > 60
          ? "High"
          : score > 40
          ? "Medium"
          : "Low",
    },
    message: "Dynamic scoring based on text analysis",
  };
}

// API endpoint
app.post("/api/analyze", (req, res) => {
  const inputText = req.body.input || "";
  const response = analyzeSecurityData(inputText);
  res.json(response);
});

// Start server
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
