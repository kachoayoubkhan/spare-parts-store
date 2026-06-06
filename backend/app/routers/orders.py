from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload

from .. import models, schemas
from ..database import get_db
from ..dependencies import get_current_customer
from ..serializers import to_order_response


router = APIRouter(
    prefix="/orders",
    tags=["Orders"],
)


@router.post("/", response_model=schemas.OrderCreateResponse)
def create_order(
    order_data: schemas.OrderCreate,
    customer: models.Customer = Depends(get_current_customer),
    db: Session = Depends(get_db),
):
    total_amount = 0
    order_items_list = []

    for item in order_data.items:
        product = (
            db.query(models.Product)
            .filter(
                models.Product.id == item.product_id,
                models.Product.is_active.is_(True),
            )
            .first()
        )

        if not product:
            raise HTTPException(
                status_code=404,
                detail=f"Product {item.product_id} not found",
            )

        if product.stock_quantity < item.quantity:
            raise HTTPException(
                status_code=400,
                detail=f"Not enough stock for {product.name}",
            )

        subtotal = float(product.price) * item.quantity
        total_amount += subtotal
        order_items_list.append(
            models.OrderItem(
                product_id=item.product_id,
                quantity=item.quantity,
                unit_price=product.price,
                subtotal=subtotal,
            )
        )
        product.stock_quantity -= item.quantity

    new_order = models.Order(
        customer_id=customer.id,
        delivery_address=order_data.delivery_address.strip(),
        delivery_city=order_data.delivery_city.strip(),
        phone=order_data.phone.strip(),
        notes=order_data.notes,
        total_amount=total_amount,
    )

    db.add(new_order)
    db.flush()

    for order_item in order_items_list:
        order_item.order_id = new_order.id
        db.add(order_item)

    db.commit()

    created_order = (
        db.query(models.Order)
        .options(joinedload(models.Order.items).joinedload(models.OrderItem.product))
        .filter(models.Order.id == new_order.id)
        .first()
    )

    return {
        "message": "Order placed successfully",
        "order_id": new_order.id,
        "order": to_order_response(created_order),
    }


@router.get("/", response_model=list[schemas.OrderResponse])
def get_my_orders(
    customer: models.Customer = Depends(get_current_customer),
    db: Session = Depends(get_db),
):
    orders = (
        db.query(models.Order)
        .options(joinedload(models.Order.items).joinedload(models.OrderItem.product))
        .filter(models.Order.customer_id == customer.id)
        .order_by(models.Order.order_date.desc())
        .all()
    )
    return [to_order_response(order) for order in orders]
