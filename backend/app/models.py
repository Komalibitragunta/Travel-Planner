from sqlalchemy import Column, Integer, String, Date, DateTime, Boolean, Float, JSON
from sqlalchemy.sql import func
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base
from datetime import datetime
from typing import Optional, List


# -------------------------------------------------------------
# TRIP MODEL
# -------------------------------------------------------------
class Trip(Base):
    __tablename__ = "trips"

    id = Column(Integer, primary_key=True, index=True)
    destination = Column(String)
    start_date = Column(String)
    end_date = Column(String)
    itinerary = Column(JSON)
    budget = Column(Integer)


# -------------------------------------------------------------
# NOTIFICATION MODEL
# -------------------------------------------------------------
class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    title = Column(String, nullable=False)
    message = Column(String, nullable=False)
    type = Column(String, default="system")   # ✅ must exist
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
# -------------------------------------------------------------
# RESTAURANT MODEL  (FIXED COMPLETELY)
# -------------------------------------------------------------
class Restaurant(Base):
    __tablename__ = "restaurants"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    type = Column(String)
    address = Column(String)
    rating = Column(Float)
    cuisines = Column(JSON)
    distance = Column(Float)
    city = Column(String, index=True)
    image = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

class FavoriteHotel(Base):
    __tablename__ = "favorite_hotels"

    id = Column(Integer, primary_key=True)
    user_id = Column(String)
    name = Column(String)
    address = Column(String)
    distance = Column(Float)
    rating = Column(Float)
    price = Column(Integer)
    distance = Column(Float)
    lat = Column(Float)
    lon = Column(Float)
    website = Column(String)
    image = Column(String)
