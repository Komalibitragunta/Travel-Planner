from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.services.notification_service import create_notification
from app.routes.itinerary import router as itinerary_router
from app.routes.hotels import router as hotels_router
from app.routes.restaurants import router as restaurants_router
from app.routes.transport import router as transport_router
from app.routes.autocomplete import router as auto_router
from app.routes.chat import router as chat_router
from app.routes.notifications import router as notifications_router
from app.routes.dashboard import router as dashboard_router
from app.routes.pdf_download import router as pdf_router
from app.auth.auth import router as auth_router
from app.routes.favorites import router as favorites_router
from app.database import engine
from app.models import Base

app = FastAPI(title="Smart Travel Planner API")

# CORS FIX
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ROUTES ----------------------------
app.include_router(auth_router, prefix="/auth")
app.include_router(itinerary_router)
app.include_router(hotels_router)
app.include_router(restaurants_router)     #  << 🔥 MOST IMPORTANT
app.include_router(transport_router)
app.include_router(auto_router, prefix="/api")
app.include_router(chat_router, prefix="/chat")
app.include_router(notifications_router)
app.include_router(dashboard_router)
app.include_router(pdf_router)
app.include_router(favorites_router)
# -----------------------------------

@app.get("/")
def root():
    return {"status": "Backend Running"}

@app.on_event("startup")
def startup_event():
    db = SessionLocal()
    create_notification(
        db=db,
        user_id=1,
        title="🚀 Welcome",
        message="Smart Travel Notifications Enabled!",
        type="system"
    )
    db.close()
Base.metadata.create_all(bind=engine)
