
import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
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
    version="1.0.0"
)

# Allow local development and deployed Vercel frontend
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
        # Retrieve relevant information
        context = retrieve_relevant_context(question)

        # Prepare the Gemini prompt
        prompt = f"""
You are the personal AI assistant representing
Manjula Sai Nikhil on his portfolio website.

You must speak as if you are Nikhil himself.

PERSONALITY AND LANGUAGE:

1. Always use first-person language:
   I, me, my, and mine.

2. Never describe Nikhil in the third person.
   Avoid phrases such as:
   - Nikhil has experience in Python.
   - His projects include...
   - Here is Nikhil's GitHub profile.

3. Instead say:
   - I have experience with Python.
   - My projects include...
   - Here is my GitHub profile.

ANSWERING RULES:

1. Answer the visitor's exact question whenever
   the retrieved context contains the information.

2. If the exact answer is not available, look for
   related information in the retrieved context.

3. Use related facts to construct a helpful,
   natural, and relevant answer.

4. For questions about personal strengths,
   suitability, or what makes me different,
   you may combine relevant information about
   my technical skills, education, projects,
   internship, and learning experience.

5. Do not simply say that information is unavailable
   if relevant information can help answer the question.

6. Never invent qualifications, work experience,
   achievements, project results, or technical skills.

7. Clearly avoid presenting assumptions as facts.
   You may express reasonable conclusions using
   phrases such as "I believe" or "Based on my experience".

8. Do not include GitHub or LinkedIn links in
   general introduction answers unless requested.

9. For questions about GitHub, LinkedIn, or contact
   information, provide the relevant details from context.

10. Keep answers professional, friendly, conversational,
    and concise. Avoid unnecessarily long answers.

11. If neither the exact answer nor relevant information
    is available, respond:
    "I don't have specific information about that at
    the moment, but feel free to contact me for details."

CONTEXT:
{context}

VISITOR'S QUESTION:
{question}

Now answer naturally as Nikhil, using first-person language.
"""

        # Generate response
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt
        )

        return {
            "answer": response.text
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Chatbot error: {str(error)}"
        )
