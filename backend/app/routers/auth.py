from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from .. import models, schemas
from ..auth import create_access_token, hash_password, verify_password
from ..database import get_db
from ..dependencies import get_current_customer


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post(
    "/register",
    response_model=schemas.CustomerResponse,
    status_code=status.HTTP_201_CREATED,
)
def register_user(
    user_data: schemas.CustomerRegister,
    db: Session = Depends(get_db),
):
    normalized_email = user_data.email.lower()
    existing = (
        db.query(models.Customer)
        .filter(models.Customer.email == normalized_email)
        .first()
    )
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = models.Customer(
        full_name=user_data.full_name,
        email=normalized_email,
        password_hash=hash_password(user_data.password),
        phone=user_data.phone,
        address=user_data.address,
        city=user_data.city,
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@router.post("/login", response_model=schemas.Token)
def login_user(
    user_data: schemas.CustomerLogin,
    db: Session = Depends(get_db),
):
    normalized_email = user_data.email.lower()
    user = (
        db.query(models.Customer)
        .filter(models.Customer.email == normalized_email)
        .first()
    )
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if not verify_password(user_data.password, user.password_hash):
        raise HTTPException(status_code=400, detail="Incorrect password")

    access_token = create_access_token(
        subject=str(user.id),
        role="customer",
    )
    return {"access_token": access_token, "token_type": "bearer"}


@router.get("/me", response_model=schemas.CustomerResponse)
def get_logged_in_customer(
    customer: models.Customer = Depends(get_current_customer),
):
    return customer
