const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/user.routes");
const taskRoutes = require("./routes/task.routes");
const adminRoutes = require("./routes/admin.routes");
const errorMiddleware = require("./middleware/error.middleware");
const { swaggerUi, specs } = require("./config/swagger");



const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/tasks", taskRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

app.use(errorMiddleware);

app.get("/", (req, res) => {
  res.send("API running...");
});

module.exports = app;