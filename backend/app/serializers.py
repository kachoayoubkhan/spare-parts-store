from . import models, schemas


def to_order_item_response(item: models.OrderItem) -> schemas.OrderItemResponse:
    return schemas.OrderItemResponse(
        product_id=item.product_id,
        product_name=item.product.name if item.product else "",
        quantity=item.quantity,
        unit_price=float(item.unit_price),
        subtotal=float(item.subtotal),
    )


def to_order_response(order: models.Order) -> schemas.OrderResponse:
    return schemas.OrderResponse(
        id=order.id,
        customer_id=order.customer_id,
        total_amount=float(order.total_amount),
        status=order.status,
        order_date=order.order_date,
        delivery_address=order.delivery_address,
        delivery_city=order.delivery_city,
        phone=order.phone,
        notes=order.notes,
        items=[to_order_item_response(item) for item in order.items],
    )
