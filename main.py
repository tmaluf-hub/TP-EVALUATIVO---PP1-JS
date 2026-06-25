from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.routers.videojuegos import router as videojuegos_router

app = FastAPI(title="API de Videojuegos")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(videojuegos_router)
