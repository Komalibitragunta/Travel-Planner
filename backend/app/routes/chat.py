from fastapi import APIRouter
from pydantic import BaseModel
import requests
import os

router = APIRouter()

class ChatRequest(BaseModel):
    question: str

OPENAI_API_KEY = "your_openai_key_here"

@router.post("/ask")
def answer_question(data: ChatRequest):
    try:
        url = "https://api.openai.com/v1/chat/completions"
        
        payload = {
            "model": "gpt-4o-mini",
            "messages": [
                {"role": "system", "content": 
                 "You are a travel assistant chatbot. "
                 "Answer only travel-related questions, suggest hotels, "
                 "routes, places, food, itinerary tips, budget planning, etc."},
                {"role": "user", "content": data.question}
            ]
        }

        headers = {
            "Authorization": f"Bearer {OPENAI_API_KEY}",
            "Content-Type": "application/json"
        }

        res = requests.post(url, json=payload, headers=headers).json()
        answer = res["choices"][0]["message"]["content"]

        return {"answer": answer}

    except Exception as e:
        return {"answer": "Error: Unable to answer right now."}
