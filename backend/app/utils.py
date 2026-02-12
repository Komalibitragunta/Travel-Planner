import hashlib
from datetime import datetime, timedelta
from jose import jwt

# Secret key for JWT
SECRET_KEY = "SMART_TRAVEL_SECRET_KEY_2025"
ALGORITHM = "HS256"

# -------------------------
# HASH PASSWORD
# -------------------------
def hash_password(password: str) -> str:
    """Convert plain password to SHA-256 hashed password"""
    return hashlib.sha256(password.encode()).hexdigest()


# -------------------------
# VERIFY PASSWORD
# -------------------------
def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Check if the stored hash matches user entered password"""
    return hash_password(plain_password) == hashed_password


# -------------------------
# CREATE ACCESS TOKEN (JWT)
# -------------------------
def create_access_token(data: dict):
    """Generate a JWT token valid for 8 hours"""
    to_encode = data.copy()
    to_encode["exp"] = datetime.utcnow() + timedelta(hours=8)
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
