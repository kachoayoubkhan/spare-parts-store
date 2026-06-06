from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import get_settings
from .database import Base, engine
from .routers import auth, bookings, categories, orders, products, staff, staff_routes


settings = get_settings()

app = FastAPI(title="Vehicle Spare Parts & Repair Service API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if settings.allow_all_origins else settings.cors_origins,
    allow_credentials=not settings.allow_all_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)


if settings.auto_create_tables:
    Base.metadata.create_all(bind=engine)

app.include_router(categories.router)
app.include_router(products.router)
app.include_router(auth.router)
app.include_router(orders.router)
app.include_router(staff.router)
app.include_router(staff_routes.router)
app.include_router(bookings.router)

@app.get("/")
def root():
    return {"message": "Backend is running!"}


@app.get("/health")
def healthcheck():
    return {"status": "ok"}
