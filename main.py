from fastapi import FastAPI
from pydantic import BaseModel
import requests

app = FastAPI()

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],  # Allow POST, GET, OPTIONS, etc.
    allow_headers=["*"],
)

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "gemma3:4b"

# -------- Request & Response Schemas --------
class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str

# -------- Chat Endpoint --------
@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    print(ChatRequest)
    payload = {
        "model": MODEL_NAME,
        "prompt": request.message,
        "stream": False
    }

    try:
        response = requests.post(OLLAMA_URL, json=payload)
        response.raise_for_status()
        data = response.json()
        return ChatResponse(reply=data["response"])

    except Exception as e:
        return ChatResponse(reply="Error communicating with the model.")
