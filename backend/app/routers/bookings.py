from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from .. import models, schemas
from ..database import get_db
from ..dependencies import get_current_customer


router = APIRouter(
    prefix="/bookings",
    tags=["Repair Bookings"],
)


@router.post("/", response_model=schemas.BookingResponse)
def create_booking(
    booking: schemas.BookingCreate,
    customer: models.Customer = Depends(get_current_customer),
    db: Session = Depends(get_db),
):
    new_booking = models.Booking(
        customer_id=customer.id,
        **booking.model_dump(),
    )
    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)
    return new_booking


@router.get("/my", response_model=list[schemas.BookingResponse])
def get_my_bookings(
    customer: models.Customer = Depends(get_current_customer),
    db: Session = Depends(get_db),
):
    return (
        db.query(models.Booking)
        .filter(models.Booking.customer_id == customer.id)
        .order_by(models.Booking.created_at.desc())
        .all()
    )
