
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
    global knowledge_embeddings

    if knowledge_embeddings is not None:
        return

    knowledge_embeddings = []

    # Generate one embedding for each knowledge document
    for item in knowledge_base:

        document = (
            item["category"] + "\n" + item["content"]
        )

        embedding = create_embedding(document)

        knowledge_embeddings.append(embedding)

    print(
        f"Knowledge base embeddings created: "
        f"{len(knowledge_embeddings)} documents"
    )


def retrieve_relevant_context(question, top_k=5):

    prepare_knowledge_base()

    question_embedding = create_embedding(question)

    similarities = []

    for index, document_embedding in enumerate(knowledge_embeddings):

        similarity = np.dot(
            question_embedding,
            document_embedding
        ) / (
            np.linalg.norm(question_embedding)
            * np.linalg.norm(document_embedding)
        )

        similarities.append((similarity, index))

    similarities.sort(reverse=True)

    print("\n--- RAG RETRIEVAL SCORES ---")

    for score, index in similarities:
        print(
            f"{knowledge_base[index]['category']}: {score:.4f}"
        )

    selected_documents = similarities[:top_k]

    context = []

    for score, index in selected_documents:
        context.append(
            knowledge_base[index]["category"]
            + "\n"
            + knowledge_base[index]["content"]
        )

    return "\n\n".join(context)
