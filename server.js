const express = require("express");

const app = express();
const port = process.env.PORT || 3000; // Required for Render

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Joshua AI Website Generator</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #1e3c72, #2a5298);
          color: white;
          text-align: center;
          padding-top: 100px;
          margin: 0;
        }
        input {
          padding: 12px;
          width: 300px;
          border-radius: 8px;
          border: none;
          margin-right: 10px;
        }
        button {
          padding: 12px 20px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-weight: bold;
        }
      </style>
    </head>
    <body>
      <h1>Joshua's AI Website Generator 🚀</h1>
      <p>Describe the website you want:</p>
      <form method="POST" action="/generate">
        <input name="idea" placeholder="Example: Marketing agency website" required />
        <button type="submit">Generate</button>
      </form>
    </body>
    </html>
  `);
});

// Generate Route
app.post("/generate", (req, res) => {
  const idea = req.body.idea;

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Generated Website</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: #f4f4f4;
          text-align: center;
          padding: 50px;
          margin: 0;
        }
        .card {
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          display: inline-block;
        }
        button {
          padding: 12px 20px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-weight: bold;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>${idea}</h1>
        <p>This is a modern, high-converting ${idea} powered by Node.js.</p>
        <button onclick="window.location.href='/'">
          Generate Another
        </button>
      </div>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log("Server running on port " + port);
});
