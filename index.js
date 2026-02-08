import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Health check
app.get("/", (req, res) => {
  res.json({ status: "Learn with Jiji backend running 🚀" });
});

// CORE API ENDPOINT
app.post("/ask-jiji", async (req, res) => {
  try {
    const { query } = req.body;

    // Basic validation
    if (!query || query.length < 3) {
      return res.status(400).json({ error: "Invalid query" });
    }

    // Mocked AI response
    const answer =
      "Retrieval-Augmented Generation (RAG) combines retrieval with language models to generate accurate, context-aware answers.";

    // Fetch learning resources
    const { data: resources, error } = await supabase
      .from("resources")
      .select("title, type, file_url")
      .ilike("keywords", `%${query.toLowerCase()}%`);

    if (error) {
      return res.status(500).json({ error: "Failed to fetch resources" });
    }

    res.json({
      answer,
      resources: resources.map((r) => ({
        title: r.title,
        type: r.type,
        url: r.file_url,
      })),
    });
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
