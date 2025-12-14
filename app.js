import express from "express";
import router from "./src/routes/index.js";

const app = express();

app.use(express.json());

// app.post('/api/register', (req, res) => {
//   res.status(201).send("Register endpoint is working");
// });

app.use((req, res, next) => {
  console.log(`Received request for: ${req.method} ${req.url}`);
  next();
});

app.use("/api", router);
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
