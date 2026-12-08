import express from "express";
import dotenv from "dotenv";
import { createScript } from "./ai.js";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("VEXON GAMING AI is running!");
});

app.get("/create-script", async (req, res) => {
  try {
    const script = await createScript();
    res.json({ success: true, script });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI script creation failed" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`VEXON GAMING AI running on port ${PORT}`);
});
