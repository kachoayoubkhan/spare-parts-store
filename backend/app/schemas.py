from datetime import date, datetime, time
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field


OrderStatus = Literal["pending", "processing", "shipped", "delivered", "cancelled"]
BookingStatus = Literal["pending", "confirmed", "in_progress", "completed", "cancelled"]


class CategoryBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    description: str | None = None


class CategoryCreate(CategoryBase):
    pass


class CategoryResponse(BaseModel):
    id: int
    name: str
    description: str | None = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ProductBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    description: str | None = None
    category_id: int
    price: float = Field(..., gt=0)
    stock_quantity: int = Field(default=0, ge=0)
    image_url: str | None = None
    brand: str | None = Field(default=None, max_length=100)
    is_active: bool = True


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=200)
    description: str | None = None
    category_id: int | None = None
    price: float | None = Field(default=None, gt=0)
    stock_quantity: int | None = Field(default=None, ge=0)
    image_url: str | None = None
    brand: str | None = Field(default=None, max_length=100)
    is_active: bool | None = None


class ProductResponse(BaseModel):
    id: int
    name: str
    description: str | None = None
    price: float
    stock_quantity: int
    image_url: str | None = None
    brand: str | None = None
    is_active: bool
    created_at: datetime
    updated_at: datetime
    category: CategoryResponse | None = None

    model_config = ConfigDict(from_attributes=True)


class CustomerRegister(BaseModel):
    full_name: str = Field(..., min_length=3, max_length=150)
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=72)
    phone: str | None = Field(default=None, max_length=20)
    address: str | None = None
    city: str | None = Field(default=None, max_length=100)


class CustomerLogin(BaseModel):
    email: EmailStr
    password: str


class CustomerResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    phone: str | None = None
    address: str | None = None
    city: str | None = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class StaffLogin(BaseModel):
    email: EmailStr
    password: str


class StaffResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    role: str
    is_active: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class OrderItemCreate(BaseModel):
    product_id: int
    quantity: int = Field(..., gt=0)


class OrderCreate(BaseModel):
    delivery_address: str = Field(..., min_length=5)
    delivery_city: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=7, max_length=20)
    notes: str | None = None
    items: list[OrderItemCreate] = Field(..., min_length=1)


class OrderItemResponse(BaseModel):
    product_id: int
    product_name: str
    quantity: int
    unit_price: float
    subtotal: float

    model_config = ConfigDict(from_attributes=True)


class OrderResponse(BaseModel):
    id: int
    customer_id: int
    total_amount: float
    status: OrderStatus
    order_date: datetime
    delivery_address: str
    delivery_city: str
    phone: str
    notes: str | None = None
    items: list[OrderItemResponse]

    model_config = ConfigDict(from_attributes=True)


class OrderCreateResponse(BaseModel):
    message: str
    order_id: int
    order: OrderResponse


class OrderStatusUpdate(BaseModel):
    status: OrderStatus


class BookingBase(BaseModel):
    vehicle_type: str = Field(..., min_length=2, max_length=100)
    vehicle_model: str | None = Field(default=None, max_length=150)
    registration_number: str | None = Field(default=None, max_length=50)
    service_type: str = Field(..., min_length=2, max_length=100)
    description: str | None = None
    preferred_date: date
    preferred_time: time


class BookingCreate(BookingBase):
    pass


class BookingUpdate(BaseModel):
    status: BookingStatus


class BookingResponse(BookingBase):
    id: int
    customer_id: int
    status: BookingStatus
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
