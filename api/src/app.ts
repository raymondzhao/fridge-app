import express from "express";
import foodRoutes from "./routes/food.routes";
import cors from 'cors';

const app = express();

// middleware
app.use(express.json());

let corsOptions = {
   origin : ['http://localhost:5173'],
}
app.use(cors(corsOptions))

// routes
app.use("/food", foodRoutes)

// base level health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

export default app;
