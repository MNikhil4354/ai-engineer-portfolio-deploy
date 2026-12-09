
import os
import numpy as np

from dotenv import load_dotenv
from google import genai
from knowledge_base import knowledge_base

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

EMBEDDING_MODEL = "gemini-embedding-2"

knowledge_embeddings = None
normalized_embeddings = None


def create_embedding(text):
    response = client.models.embed_content(
        model=EMBEDDING_MODEL,
        contents=text
    )

    return np.array(
        response.embeddings[0].values,
        dtype=np.float32
    )


def prepare_knowledge_base():
    global knowledge_embeddings, normalized_embeddings

    if knowledge_embeddings is not None:
        return

    embeddings = []

    for item in knowledge_base:
        document = item["category"] + "\n" + item["content"]
        embeddings.append(create_embedding(document))

    knowledge_embeddings = np.vstack(embeddings)

    norms = np.linalg.norm(
        knowledge_embeddings,
        axis=1,
        keepdims=True
    )

    normalized_embeddings = knowledge_embeddings / np.maximum(norms, 1e-12)

    print(
        f"Knowledge base embeddings created: "
        f"{len(knowledge_embeddings)} documents",
        flush=True
    )


def retrieve_relevant_context(question, top_k=5):
    prepare_knowledge_base()

    question_embedding = create_embedding(question)

    question_norm = np.linalg.norm(question_embedding)

    normalized_question = question_embedding / max(
        question_norm, 1e-12
    )

    similarities = normalized_embeddings @ normalized_question

    top_indices = np.argsort(similarities)[::-1][:top_k]

    print("\n--- RAG RETRIEVAL SCORES ---", flush=True)

    for index in top_indices:
        print(
            f"{knowledge_base[index]['category']}: "
            f"{similarities[index]:.4f}",
            flush=True
        )

    context = []

    for index in top_indices:
        context.append(
            knowledge_base[index]["category"]
            + "\n"
            + knowledge_base[index]["content"]
        )

    return "\n\n".join(context)
