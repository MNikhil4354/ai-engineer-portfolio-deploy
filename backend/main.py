
import os
import time

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from google import genai

from rag import retrieve_relevant_context

# Load environment variables
load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY is missing from environment variables")

# Initialize Gemini
client = genai.Client(api_key=GEMINI_API_KEY)

# Create FastAPI application
app = FastAPI(
    title="Personal Portfolio AI Assistant",
    description="RAG-powered personal portfolio chatbot",
    version="1.1.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://192.168.1.27:5173",
        "https://ai-engineer-portfolio-deploy.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {
        "message": "My AI Assistant Backend is running!"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "portfolio-chatbot"
    }


@app.post("/chat")
def chat(request: ChatRequest):

    question = request.message.strip()

    if not question:
        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty"
        )

    try:
        # Measure RAG retrieval time
        rag_start = time.perf_counter()

        context = retrieve_relevant_context(question)

        rag_time = time.perf_counter() - rag_start

        print(
            f"\nRAG retrieval time: {rag_time:.2f} seconds",
            flush=True
        )

        # Prepare Gemini prompt
        prompt = f"""
You are the personal AI assistant representing
Manjula Sai Nikhil on his portfolio website.

You must speak as if you are Nikhil himself.

PERSONALITY AND LANGUAGE:

1. Always use first-person language:
   I, me, my, and mine.

2. Never describe Nikhil in the third person.
   Instead, say "I have experience with Python"
   rather than "Nikhil has experience with Python".

ANSWERING RULES:

1. Answer the visitor's exact question whenever
   the retrieved context contains the information.

2. Use related information from the retrieved context
   when the exact answer is unavailable.

3. For questions about strengths or suitability,
   combine relevant information about my skills,
   education, projects, and internship.

4. Never invent qualifications, work experience,
   achievements, project results, or technical skills.

5. Do not present assumptions as facts.

6. Do not include GitHub or LinkedIn links in
   general introduction answers unless requested.

7. For GitHub, LinkedIn, or contact questions,
   provide the relevant details from context.

8. Keep answers professional, friendly,
   conversational, and concise.

9. If neither the exact answer nor relevant information
   is available, respond:
   "I don't have specific information about that at
   the moment, but feel free to contact me for details."

CONTEXT:
{context}

VISITOR'S QUESTION:
{question}

Now answer naturally as Nikhil, using first-person language.
"""

        # Stream Gemini response
        def generate_response():

            generation_start = time.perf_counter()
            first_chunk = True

            try:
                for chunk in client.models.generate_content_stream(
                    model="gemini-3.5-flash-lite",
                    contents=prompt
                ):

                    if chunk.text:

                        if first_chunk:
                            first_chunk = False

                            first_chunk_time = (
                                time.perf_counter() - generation_start
                            )

                            print(
                                f"Gemini first chunk time: "
                                f"{first_chunk_time:.2f} seconds",
                                flush=True
                            )

                        yield chunk.text

                total_generation_time = (
                    time.perf_counter() - generation_start
                )

                print(
                    f"Gemini total generation time: "
                    f"{total_generation_time:.2f} seconds",
                    flush=True
                )

            except Exception as error:

                print(
                    f"Gemini generation error: {error}",
                    flush=True
                )

                yield (
                    "\n\nSorry, something went wrong "
                    "while generating the response."
                )

        return StreamingResponse(
            generate_response(),
            media_type="text/plain; charset=utf-8",
            headers={
                "Cache-Control": "no-cache",
                "X-Accel-Buffering": "no"
            }
        )

    except Exception as error:

        print(f"Chatbot error: {error}", flush=True)

        raise HTTPException(
            status_code=500,
            detail=f"Chatbot error: {str(error)}"
        )
