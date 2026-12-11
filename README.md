<img src="img/rag_langGraph_title.jpg" alt="RAG Lab — LangGraph + RAG Mini Lab" width="640">

# TypeScript RAG + LangGraph Lab · [🇪🇸 Español](README.es.md)

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![LangGraph](https://img.shields.io/badge/LangGraph-1C3C3C?logo=langchain&logoColor=white)](https://www.langchain.com/langgraph)
[![OpenAI](https://img.shields.io/badge/OpenAI-412991)](https://platform.openai.com/docs)
[![Zod](https://img.shields.io/badge/Zod-3E67B1?logo=zod&logoColor=white)](https://zod.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)

A self-taught personal learning project to explore **RAG** and **LangGraph** by building the pipeline from scratch in TypeScript.

## What is this?

An interactive CLI that lets you:

1. Embed documents from knowledge/
2. Audit embedded documents
3. Try RAG (similarity search)
4. Use RAG (ask the LLM)
5. Test simple LangGraph
6. Test LangGraph V2 (with query reformulation)
7. Exit

## How to use it

1. Put the files you want to use for RAG in src/knowledge/ (they must be markdown ".md")
2. Load the documents before using RAG or LangGraph (the result is saved to a .json file in /data)
3. You can check which files are part of your RAG.
4. Pick an option and type anything.
5. In LangGraph v2, try typing something unrelated and watch it fail (there is also a retry limit and an exit condition).

## RAG architecture

The program turns your string into an embedding, compares it with the RAG embeddings, and passes the best-matching document to the LLM as context to answer your question.

```
Question
   ↓
Embedding (text-embedding-3-small)
   ↓
Retrieval (cosine similarity, min score 0.4)
   ↓
Context (top-1, truncated to 600 words)
   ↓
LLM (gpt-4o-mini)
   ↓
Answer
```

## LangGraph V1

The state machine is exactly the same as before, but managed by LangGraph. The simplest possible case.

**LangGraph V1** — orchestrated with a graph:

```
          ┌──────────────────────────────────┐
          │              START               │
          └──────────────┬───────────────────┘
                         ↓
                 ┌───────────────┐
                 │   retrieval   │  search() → buildContext()
                 └───────┬───────┘
                         ↓
                 ┌───────────────┐
                 │  generation   │  generateAnswer(context, query)
                 └───────┬───────┘
                         ↓
                ┌─────────────────┐
                │       END       │  returns the final state
                └─────────────────┘
```

## LangGraph V2

A version that introduces **conditional edges** and **loops**. When the best match does not reach the similarity threshold (0.4), the graph shows the available topics and asks the user to reformulate their query instead of answering with an unrelated document.

```
              ┌──────────────────────────────────┐
              │              START               │
              └──────────────┬───────────────────┘
                             ↓
                     ┌───────────────┐
                     │   retrieval   │  search() → buildContext()
                     └───────┬───────┘
                             ↓
                  ┌─────────────────────┐
                  │  valid context?     │  conditional edge
                  └────┬───────────┬────┘
                       │           │
                  YES  │           │  NO
                       ↓           ↓
               ┌──────────┐   ┌────────────┐
               │generate  │   │reformulate │  shows topics
               └─────┬────┘   │ and asks   │  and waits for input
                     ↓        │ for new    │
                    END       │ query      │
                              └─────┬──────┘
                                    ↓
                             ┌───────────┐
                             │ retrieval │  retries
                             └───────────┘
```

### LangGraph concepts

| Concept         | What it is                                            |
| --------------- | ----------------------------------------------------- |
| **StateSchema** | Data contract of the graph (query, context, answer)   |
| **StateGraph**  | Container for nodes and edges                         |
| **Node**        | Function that receives the state and returns a partial update |
| **Edge**        | Direct connection between nodes                       |
| **START / END** | Entry and exit markers of the graph                   |

## Stack

- **TypeScript** + **Node.js** (ESM)
- **LangGraph** (`@langchain/langgraph`) for graph orchestration
- **OpenAI API** (embeddings + chat completions)
- **Zod** for schema validation
- **Vitest** for unit tests

## Project structure

```
src/
├── index.ts                  → interactive CLI
├── graph/
│   ├── state.ts              → graph StateSchema
│   ├── graph.ts              → V1 graph (linear)
│   └── graphV2.ts            → V2 graph (conditional edges, loops)
├── rag/
│   ├── types.ts              → interfaces (Document, SearchResult...)
│   └── documents.ts          → .md file loading
├── services/
│   ├── contextBuilder.ts     → context formatting
│   ├── embeddingService.ts   → embedding generation
│   ├── generationService.ts  → LLM calls
│   ├── retrievalService.ts   → cosine similarity search
│   ├── ragService.ts         → traditional RAG orchestration
│   └── storage.ts            → embedding persistence
├── utils/
│   └── cosineSimilarity.ts   → cosine similarity math
└── knowledge/                → source documents (.md)
```

## Setup

```bash
npm install
cp .env.example .env   # add your OPENAI_API_KEY
npm start
```

## Scripts

| Command          | Description               |
| ---------------- | ------------------------- |
| `npm start`      | Runs the CLI app          |
| `npm test`       | Runs tests with Vitest    |
| `npm run build`  | Compiles TypeScript       |
| `npm run lint`   | Lint check                |
| `npm run format` | Formats with Prettier     |