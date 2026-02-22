from fastapi import APIRouter
from app.models import User
from app.schemas import UserCreate
from app.auth import create_access_token
from app.database import SessionLocal
from sqlalchemy.orm import Session
from fastapi import Depends, HTTPException

from app.schemas import UserLogin

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already exists")

    new_user = User(email=user.email, password = user.password)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"message": "User created successfully", "data": new_user}


@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()
    if not db_user:
        raise HTTPException(status_code=400, detail="Invalid credentials")
    token = create_access_token(data={"email": db_user.email})
    return {"message": "Login successful", "token": token}
    