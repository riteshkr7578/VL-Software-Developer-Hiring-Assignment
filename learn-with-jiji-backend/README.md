````md
# Learn with Jiji – Backend

This project is a backend service for **Learn with Jiji**, an AI learning companion by VeidaLabs.  
It powers the search-and-respond flow used by the frontend application.

---

## Tech Stack
- Node.js + Express
- Supabase (Database, Auth, Storage)
- REST API

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd learn-with-jiji-backend
````

### 2. Create a `.env` file

```env
SUPABASE_URL=your_project_url
SUPABASE_ANON_KEY=your_publishable_key
PORT=3000
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the server

```bash
node index.js
```

The server will start at:

```
http://localhost:3000
```

---

## API Endpoint

### POST /ask-jiji

**Request Body**

```json
{
  "query": "Explain RAG"
}
```

**Response**

```json
{
  "answer": "Text response",
  "resources": [
    {
      "title": "Intro to RAG",
      "type": "ppt",
      "url": "..."
    },
    {
      "title": "What is RAG?",
      "type": "video",
      "url": "..."
    }
  ]
}
```

---

## Auth & Security

* Supabase Row Level Security (RLS) enabled
* Public read access for learning resources
* No secrets stored in source code

---

## Improvements with More Time

* Semantic search using embeddings
* User authentication and personalization
* Caching for faster API responses

```

---
