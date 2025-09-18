# backend/main.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# ==========================
# CONFIGURAR CORS
# ==========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================
# DATOS DE VIDEOJUEGOS
# ==========================
videojuegos = [
    {
        "id": 1,
        "titulo": "The Legend of Zelda: Breath of the Wild",
        "descripcion": "Explora un vasto mundo abierto lleno de misterios y aventuras.",
        "long_desc": "Zelda: Breath of the Wild reinventa la saga con un enorme mundo abierto...",
        "imagen": "zelda.jpg",
        "video_url": "https://www.youtube.com/embed/sjxLF4IYnJc",
        "categoria": "aventura mundo abierto"
    },
    {
        "id": 2,
        "titulo": "Elden Ring",
        "descripcion": "Un RPG desafiante en un mundo oscuro y misterioso.",
        "long_desc": "Elden Ring es un RPG de mundo abierto con combate exigente...",
        "imagen": "eldenring.jpg",
        "video_url": "https://www.youtube.com/embed/E3Huy2cdih0",
        "categoria": "acción rol mundo abierto"
    },
    {
        "id": 3,
        "titulo": "Minecraft",
        "descripcion": "Construye y sobrevive en un mundo lleno de bloques y creatividad.",
        "long_desc": "Minecraft ofrece modos de supervivencia y creativo...",
        "imagen": "minecraft.jpg",
        "video_url": "https://www.youtube.com/embed/MmB9b5njVbA",
        "categoria": "creativo supervivencia construcción"
    },
    {
        "id": 4,
        "titulo": "Fortnite",
        "descripcion": "Juego multijugador battle royale lleno de acción y construcción.",
        "long_desc": "Fortnite mezcla disparos, construcción y eventos dinámicos online...",
        "imagen": "fornite.jpg",
        "video_url": "https://www.youtube.com/embed/fNztlmSd5tU",
        "categoria": "acción multijugador battle royale"
    },
    {
        "id": 5,
        "titulo": "FIFA 23",
        "descripcion": "El simulador de fútbol más famoso, juega con tus equipos favoritos.",
        "long_desc": "FIFA 23 incluye modos online, carrera, torneos y mejoras en jugabilidad...",
        "imagen": "fifa23.jpg",
        "video_url": "https://www.youtube.com/embed/o3V-GvvzjE4",
        "categoria": "deportes fútbol multijugador"
    },
    {
        "id": 6,
        "titulo": "Call of Duty: Warzone",
        "descripcion": "Shooter en primera persona con intensas batallas online.",
        "long_desc": "Warzone ofrece combate battle royale y modos clásicos FPS...",
        "imagen": "warzone.jpg",
        "video_url": "https://www.youtube.com/embed/rkGWan60EO8",
        "categoria": "acción disparos fps multijugador"
    }
]


@app.get("/videojuegos")
def get_videojuegos():
    return videojuegos

@app.get("/videojuegos/{juego_id}")
def get_videojuego(juego_id: int):
    for juego in videojuegos:
        if juego["id"] == juego_id:
            return juego
    raise HTTPException(status_code=404, detail="Videojuego no encontrado")


# ==========================
# ENDPOINT DE CONTACTO
# ==========================
class Contacto(BaseModel):
    nombre: str
    email: str
    telefono: str | None = None
    asunto: str
    mensaje: str

@app.post("/contacto")
def enviar_contacto(contacto: Contacto):
    return {
        "mensaje": f"✅ Gracias {contacto.nombre}, hemos recibido tu mensaje sobre '{contacto.asunto}'. Pronto te contactaremos."
    }

# ==========================
# ENDPOINT DE IA (versión breve)
# ==========================
from pydantic import BaseModel

class Preferencia(BaseModel):
    interes: str

# ==========================
# ENDPOINT DE IA (versión breve con coincidencias)
# ==========================
class Preferencia(BaseModel):
    interes: str

@app.post("/ia")
def ia(preferencia: Preferencia):
    interes = preferencia.interes.lower()
    for juego in videojuegos:
        if interes in juego["descripcion"].lower() or interes in juego["categoria"].lower():
            return {"recomendacion": juego}
    return {"mensaje": "🤖 No encontramos coincidencias. Intenta con: aventura, rpg, creativo, shooter, battle royale, deportes."}

