from pydantic import BaseModel
from typing import Optional

class Expense(BaseModel):
    title: str
    amount: int
    category: Optional[str] = "Personal"
