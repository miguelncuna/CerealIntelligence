import json
from pathlib import Path
from typing import Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

load_dotenv()

BASE_DIR = Path(__file__).resolve().parents[2]
DATA_FILE = BASE_DIR / "data" / "opportunities.json"

app = FastAPI(
    title="Agro Bussiness API",
    description="API do Agro Bussiness para oportunidades de cereais em Moçambique.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str
    opportunity_id: Optional[int] = None


def load_opportunities():
    if not DATA_FILE.exists():
        raise FileNotFoundError(
            f"Ficheiro de dados não encontrado: {DATA_FILE}"
        )

    with DATA_FILE.open("r", encoding="utf-8") as file:
        return json.load(file)


@app.get("/")
def root():
    return {
        "name": "Agro Bussiness API",
        "status": "online",
        "version": "1.0.0",
    }


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "service": "Agro Bussiness API",
    }


@app.get("/api/opportunities")
def get_opportunities(
    province: Optional[str] = None,
    crop: Optional[str] = None,
):
    opportunities = load_opportunities()

    if province and province.lower() != "todas":
        opportunities = [
            opportunity
            for opportunity in opportunities
            if opportunity["province"].lower() == province.lower()
        ]

    if crop:
        opportunities = [
            opportunity
            for opportunity in opportunities
            if opportunity["crop"].lower() == crop.lower()
        ]

    return {
        "total": len(opportunities),
        "opportunities": opportunities,
    }


@app.get("/api/opportunities/{opportunity_id}")
def get_opportunity(opportunity_id: int):
    opportunities = load_opportunities()

    for opportunity in opportunities:
        if opportunity["id"] == opportunity_id:
            return opportunity

    raise HTTPException(
        status_code=404,
        detail="Oportunidade não encontrada.",
    )


@app.get("/api/provinces")
def get_provinces():
    opportunities = load_opportunities()

    provinces = sorted(
        list(
            {
                opportunity["province"]
                for opportunity in opportunities
            }
        )
    )

    return {
        "total": len(provinces),
        "provinces": provinces,
    }


@app.post("/api/chat")
def chat(request: ChatRequest):
    message = request.message.strip()

    if not message:
        raise HTTPException(
            status_code=400,
            detail="A mensagem não pode estar vazia.",
        )

    opportunity = None

    if request.opportunity_id is not None:
        opportunities = load_opportunities()

        opportunity = next(
            (
                item
                for item in opportunities
                if item["id"] == request.opportunity_id
            ),
            None,
        )

    if opportunity:
        context = (
            f"Estás a analisar uma oportunidade de {opportunity['crop']} "
            f"em {opportunity['province']}. "
            f"Produção estimada: {opportunity['production']}. "
            f"Preço estimado: {opportunity['price']}. "
            f"Potencial: {opportunity['potential_score']}%. "
            f"Risco: {opportunity['risk']}."
        )
    else:
        context = (
            "Ainda não foi seleccionada uma oportunidade específica."
        )

    return {
        "success": True,
        "mode": "demo",
        "message": (
            "O Cereal AI está preparado para responder. "
            "A ligação à inteligência artificial será activada "
            "na próxima etapa."
        ),
        "user_message": message,
        "context": context,
    }