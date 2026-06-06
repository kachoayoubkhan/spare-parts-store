from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError
from sqlalchemy.orm import Session

from .database import get_db
from . import models
from .auth import decode_access_token


customer_oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")
staff_oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/staff/login")


def _credentials_exception() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired token",
        headers={"WWW-Authenticate": "Bearer"},
    )


def _get_identity(
    *,
    token: str,
    expected_role: str,
    db: Session,
):
    try:
        payload = decode_access_token(token)
        subject = payload.get("sub")
        role = payload.get("role")

        if subject is None or role != expected_role:
            raise _credentials_exception()

        entity_id = int(subject)
    except (JWTError, TypeError, ValueError):
        raise _credentials_exception()

    if expected_role == "customer":
        customer = (
            db.query(models.Customer)
            .filter(models.Customer.id == entity_id)
            .first()
        )
        if not customer:
            raise HTTPException(status_code=404, detail="Customer not found")
        return customer

    staff = (
        db.query(models.Staff)
        .filter(
            models.Staff.id == entity_id,
            models.Staff.is_active.is_(True),
        )
        .first()
    )
    if not staff:
        raise HTTPException(status_code=404, detail="Staff not found or inactive")
    return staff


def get_current_customer(
    token: str = Depends(customer_oauth2_scheme),
    db: Session = Depends(get_db),
):
    return _get_identity(token=token, expected_role="customer", db=db)


def get_current_customer_id(
    customer: models.Customer = Depends(get_current_customer),
) -> int:
    return customer.id


def get_current_staff(
    token: str = Depends(staff_oauth2_scheme),
    db: Session = Depends(get_db),
):
    return _get_identity(token=token, expected_role="staff", db=db)
