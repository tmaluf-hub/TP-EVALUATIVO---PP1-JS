from fastapi import APIRouter 
from src.schemas.videojuegos import VideoJuego , VideoJuegoCreate
from fastapi import HTTPException , Body, Path, Query
router = APIRouter() 
from typing import Annotated

VideojuegoId = Annotated[int, Path(gt=0)]
GeneroBusqueda = Annotated[str, Query(min_length=3)]


videojuegos = [
    {
        "id" : 1, 
        "nombre" : "GTA V",
        "genero" : "Mundo Abierto", 
        "puntuacion" : 10
    },
    {   "id" : 2, 
        "nombre" : "Legue of Legends",
        "genero" : "MOBA",
        "puntuacion" : 7
    },
    {
        "id" : 3, 
        "nombre" : "Call of Duty",
        "genero" : "Disparos",
        "puntuacion" : 8
    },
    {   "id" : 4, 
        "nombre" : "Roblox",
        "genero" : "MMO",
        "puntuacion" : 4
    },
    {   "id": 5,
        "nombre": "Minecraft", 
        "genero": "Sandbox", 
        "puntuacion": 1
        }
        ]

@router.get("/videojuegos", response_model=list[VideoJuego])
def obtener_videojuegos():
    return videojuegos



@router.get("/videojuegos/{id}", response_model=VideoJuego, responses={404: {"description": "Videojuego no encontrado"}})
def obtener_videojuego_id(id: VideojuegoId): 
    for videojuego in videojuegos: 
        if videojuego ["id"] == id: 
            return videojuego 
    raise HTTPException(status_code=404, detail = "Videojuego no encontrado"
    )


@router.post("/videojuegos", response_model=VideoJuego)
def crear_videojuego(videojuego: VideoJuegoCreate):
    nuevo_id = max(vj["id"] for vj in videojuegos) + 1
    nuevo = {"id": nuevo_id, **videojuego.model_dump()}
    videojuegos.append(nuevo)
    
    return nuevo



@router.put("/videojuegos/{id}",response_model= VideoJuego, responses = {404: {"description" : "VideoJuego no encontrado"}})

def actualizar_videojuego(
    id: VideojuegoId,
    videojuego_actualizado: VideoJuegoCreate = Body()
    
):
    for videojuego in videojuegos: 
        if videojuego ["id"] == id: 
            videojuego.update(videojuego_actualizado.model_dump())
            return videojuego
    raise HTTPException(status_code=404, detail= ("Videojuego no encontrado "))


@router.delete("/videojuegos/{id}", response_model = VideoJuego, responses = {404: {"description" :"Videojuego no encontrado"}})
            
def eliminar_videojuego(id: VideojuegoId):
    
    for videojuego in videojuegos:
        if videojuego ["id"] == id: 
            videojuegos.remove(videojuego)
            return videojuego
        
    raise HTTPException(status_code=404, detail="Videojuego no encontrado")