import express from "express";
import notesRoutes from "./Routes/notesRoutes.js";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: "http://localhost:5173", 
}));

app.use(express.json());
app.use("/api/notes", notesRoutes);

app.get("/", (req, res) => {
    res.send("API is running...");
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on PORT:", PORT);
  });
});
