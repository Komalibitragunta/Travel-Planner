from fastapi import APIRouter, HTTPException, Response
from pydantic import BaseModel
from app.utils import hash_password, verify_password, create_access_token

router = APIRouter()

@router.options("/{path:path}")
def options_handler(path: str):
    return Response(status_code=200)

# In-memory DB
users_db = {}

class Signup(BaseModel):
    name: str
    email: str
    password: str

class Login(BaseModel):
    email: str
    password: str

# ----------------- SIGNUP -----------------
@router.post("/signup")
def signup_user(data: Signup):
    email = data.email.lower()

    if email in users_db:
        raise HTTPException(status_code=400, detail="Email already exists")

    user_id = len(users_db) + 1

    users_db[email] = {
        "id": user_id,
        "name": data.name,
        "password": hash_password(data.password)
    }

    return {"message": "Signup successful", "user_id": user_id}

# ----------------- LOGIN -----------------
@router.post("/login")
def login_user(data: Login):
    email = data.email.lower()
    user = users_db.get(email)

    if not user:
        raise HTTPException(status_code=400, detail="Invalid email")

    if not verify_password(data.password, user["password"]):
        raise HTTPException(status_code=400, detail="Invalid password")

    token = create_access_token({"sub": email})

    return {
        "message": "Login successful",
        "access_token": token,
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": email
        }
    }
