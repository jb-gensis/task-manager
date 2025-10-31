const express = require("express");
const dotenv = require("dotenv");
const taskRoutes = require("./routes/tasks");

dotenv.config();
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Task Manager API is running");
});

app.use("/tasks", taskRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
