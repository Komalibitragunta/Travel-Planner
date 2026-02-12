from pydantic import BaseModel
from typing import List

class ItineraryRequest(BaseModel):
    source: str
    destination: str
    start_date: str   # ← fixed
    end_date: str     # ← fixed
    budget: int
    interests: List[str]
