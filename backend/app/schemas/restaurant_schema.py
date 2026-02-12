from pydantic import BaseModel
from typing import List, Optional

class RestaurantBase(BaseModel):
    name: str
    type: str
    address: str
    rating: float
    cuisines: List[str]
    distance: float
    city: str
    image: str

class RestaurantOut(RestaurantBase):
    id: int

    class Config:
        orm_mode = True
