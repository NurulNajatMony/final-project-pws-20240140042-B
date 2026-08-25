const express = require("express");
const cors = require("cors");
const connectDatabase = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let databaseReady = false;
let databasePromise = null;

app.use(async (req, res, next) => {
  try {
    if (!databaseReady) {
      if (!databasePromise) {
        databasePromise = connectDatabase();
      }
      await databasePromise;
      databaseReady = true;
    }
    next();
  } catch (error) {
    console.error("Database initialization failed:", error.message);
    databasePromise = null;
    return res.status(500).json({
      message: "Database initialization failed."
    });
  }
});

app.get('/', (req, res) => {
  res.send('Welcome to SaaS Movie API! Register to get your API Key.');
});

app.use("/api", require("./routes/api"));

module.exports = app;

// Listen on port if not in Vercel environment
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);

  });
}
