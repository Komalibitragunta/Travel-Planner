from pydantic import BaseModel
from datetime import date

class TripCreate(BaseModel):
    user_id: int
    source: str | None = None
    destination: str
    start_date: date
    end_date: date
    budget: int
    weather: str
    temp: str
    total_days: int

    class Config:
        orm_mode = True


class TripResponse(BaseModel):
    id: int
    user_id: int
    destination: str
    start_date: date
    end_date: date
    budget: int
    weather: str | None
    temp: str | None
    total_days: int | None
    status: str

    class Config:
        orm_mode = True
