import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import NoteRoute from "./routes/NoteRoute.js";
import { connect_db } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());
app.use(rateLimiter);
const PORT = 5000;

app.use("/api/notes", NoteRoute);

connect_db();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
