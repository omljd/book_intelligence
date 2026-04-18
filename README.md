# Book Intelligence Platform - AI/RAG Document System

## Overview
A sophisticated full-stack platform that collects book data using automation, processes it using AI, and enables intelligent querying via a RAG (Retrieval-Augmented Generation) pipeline.

### Features
- **Automated Scraping:** Uses Selenium to collect book metadata and descriptions.
- **AI Insights:** Automatically generates summaries, genre classification, and sentiment analysis for every book.
- **RAG Pipeline:** Intelligent question-answering over book content using vector embeddings and similarity search.
- **Vector Search:** Recommends related books based on semantic similarity.
- **Premium UI:** Modern, responsive dashboard built with Next.js and Tailwind CSS.

## Screenshots
*(Add your screenshots here after running the app)*
- [Dashboard](./screenshots/dashboard.png)
- [Book Detail](./screenshots/detail.png)
- [AI Chat](./screenshots/chat.png)

## Tech Stack
- **Backend:** Django, Django REST Framework, MySQL.
- **Vector DB:** ChromaDB.
- **AI Engine:** OpenAI / LM Studio (Local LLM support).
- **Frontend:** Next.js, Tailwind CSS, Framer Motion.
- **Scraping:** Selenium.

## Setup Instructions
Please refer to [setup_instructions.md](C:\Users\omlun\.gemini\antigravity\brain\d206c20d-7d59-4cb2-ae46-4aaacda8ab67\setup_instructions.md) for detailed setup steps.

## Sample Questions
- "What are some books about mystery and adventure?"
- "Summarize the plot of 'The Great Gatsby'."
- "Which books have a positive sentiment in their descriptions?"

## API Documentation
- `GET /api/books/`: List all books.
- `GET /api/books/<id>/`: Detail of a specific book.
- `GET /api/books/<id>/recommendations/`: Recommend books.
- `POST /api/books/process/`: Process new book data.
- `POST /api/query/`: Query the RAG pipeline.

---
*Created for Internship Assignment - April 2026*
