from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload

from .. import models, schemas
from ..database import get_db
from ..dependencies import get_current_staff


router = APIRouter(
    prefix="/products",
    tags=["Products"],
)


@router.post("/", response_model=schemas.ProductResponse)
def create_product(
    product: schemas.ProductCreate,
    db: Session = Depends(get_db),
    _: models.Staff = Depends(get_current_staff),
):
    category_exists = (
        db.query(models.Category)
        .filter(models.Category.id == product.category_id)
        .first()
    )
    if not category_exists:
        raise HTTPException(status_code=404, detail="Category does not exist")

    new_product = models.Product(**product.model_dump())
    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return (
        db.query(models.Product)
        .options(joinedload(models.Product.category))
        .filter(models.Product.id == new_product.id)
        .first()
    )


@router.get("/", response_model=list[schemas.ProductResponse])
def get_all_products(db: Session = Depends(get_db)):
    return (
        db.query(models.Product)
        .options(joinedload(models.Product.category))
        .order_by(models.Product.category_id.asc(), models.Product.name.asc())
        .all()
    )


@router.get("/{product_id}", response_model=schemas.ProductResponse)
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = (
        db.query(models.Product)
        .options(joinedload(models.Product.category))
        .filter(models.Product.id == product_id)
        .first()
    )
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product


@router.put("/{product_id}", response_model=schemas.ProductResponse)
def update_product(
    product_id: int,
    updated_data: schemas.ProductUpdate,
    db: Session = Depends(get_db),
    _: models.Staff = Depends(get_current_staff),
):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    for key, value in updated_data.model_dump(exclude_unset=True).items():
        setattr(product, key, value)

    db.commit()

    return (
        db.query(models.Product)
        .options(joinedload(models.Product.category))
        .filter(models.Product.id == product_id)
        .first()
    )


@router.delete("/{product_id}")
def delete_product(
    product_id: int,
    db: Session = Depends(get_db),
    _: models.Staff = Depends(get_current_staff),
):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    db.delete(product)
    db.commit()
    return {"message": "Product deleted successfully"}
