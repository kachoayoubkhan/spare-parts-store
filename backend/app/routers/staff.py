from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from .. import models, schemas
from ..auth import create_access_token, verify_password
from ..database import get_db
from ..dependencies import get_current_staff


router = APIRouter(
    prefix="/staff",
    tags=["Staff"],
)


@router.post("/login", response_model=schemas.Token)
def staff_login(
    staff_data: schemas.StaffLogin,
    db: Session = Depends(get_db),
):
    normalized_email = staff_data.email.lower()
    staff = (
        db.query(models.Staff)
        .filter(models.Staff.email == normalized_email)
        .first()
    )
    if not staff or not staff.is_active:
        raise HTTPException(status_code=404, detail="Staff not found or inactive")

    if not verify_password(staff_data.password, staff.password_hash):
        raise HTTPException(status_code=400, detail="Incorrect password")

    token = create_access_token(subject=str(staff.id), role="staff")
    return {"access_token": token, "token_type": "bearer"}


@router.get("/me", response_model=schemas.StaffResponse)
def get_logged_in_staff(
    staff: models.Staff = Depends(get_current_staff),
):
    return staff
