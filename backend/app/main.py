
import json
import os
from pathlib import Path
from typing import Any, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI
from pydantic import BaseModel, Field


# ============================================================
# CONFIGURAÇÃO
# ============================================================

BASE_DIR = Path(__file__).resolve().parents[2]
BACKEND_DIR = BASE_DIR / "backend"
DATA_FILE = BASE_DIR / "data" / "opportunities.json"
ENV_FILE = BACKEND_DIR / ".env"

load_dotenv(
    ENV_FILE,
    override=True,
)

OPENAI_API_KEY = os.getenv(
    "OPENAI_API_KEY",
    "",
).strip()

OPENAI_MODEL = os.getenv(
    "OPENAI_MODEL",
    "gpt-5.6-luna",
).strip()

try:
    OPENAI_TIMEOUT = float(
        os.getenv(
            "OPENAI_TIMEOUT",
            "30",
        )
    )
except (TypeError, ValueError):
    OPENAI_TIMEOUT = 30.0

WEB_SEARCH_ENABLED = (
    os.getenv(
        "OPENAI_WEB_SEARCH_ENABLED",
        "true",
    )
    .strip()
    .lower()
    in {
        "1",
        "true",
        "yes",
        "on",
    }
)


# ============================================================
# CLIENTE OPENAI
# ============================================================

openai_client: Optional[OpenAI] = None

if OPENAI_API_KEY:
    openai_client = OpenAI(
        api_key=OPENAI_API_KEY,
        timeout=OPENAI_TIMEOUT,
        max_retries=0,
    )


# ============================================================
# FASTAPI
# ============================================================

app = FastAPI(
    title="Agro Bussiness API",
    description=(
        "API da plataforma Agro Bussiness "
        "e do assistente inteligente Cereal AI."
    ),
    version="1.2.0",
)


# ============================================================
# CORS
# ============================================================

FRONTEND_URL = os.getenv("FRONTEND_URL", "").strip()

ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    "http://localhost:5175",
    "http://127.0.0.1:5175",

    # Frontend público em produção
    "https://cereal-inteligente.onrender.com",
]

if FRONTEND_URL:
    ALLOWED_ORIGINS.append(FRONTEND_URL)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# MODELOS
# ============================================================

class ChatRequest(BaseModel):
    message: str = Field(
        ...,
        min_length=1,
        max_length=12000,
    )

    province: Optional[str] = None

    opportunity_id: Optional[int] = None

    opportunities: list[dict[str, Any]] = Field(
        default_factory=list,
    )


class ChatResponse(BaseModel):
    success: bool
    answer: str
    mode: str
    opportunity_id: Optional[int] = None
    web_search_used: bool = False


# ============================================================
# DADOS
# ============================================================

def load_opportunities() -> list[dict[str, Any]]:
    """
    Carrega as oportunidades da plataforma.

    O ficheiro principal é:
    CerealIntelligence/data/opportunities.json
    """

    if not DATA_FILE.exists():
        print(
            f"[DATA] Ficheiro não encontrado: {DATA_FILE}",
            flush=True,
        )
        return []

    try:
        with DATA_FILE.open(
            "r",
            encoding="utf-8",
        ) as file:
            data = json.load(file)

    except (
        json.JSONDecodeError,
        OSError,
        TypeError,
    ) as error:
        print(
            f"[DATA] Erro ao carregar dados: {error}",
            flush=True,
        )
        return []

    if isinstance(data, list):
        return data

    if isinstance(data, dict):
        opportunities = data.get(
            "opportunities"
        )

        if isinstance(
            opportunities,
            list,
        ):
            return opportunities

    print(
        "[DATA] Estrutura inválida em opportunities.json.",
        flush=True,
    )

    return []


# ============================================================
# OPORTUNIDADE SELECCIONADA
# ============================================================

def find_opportunity(
    opportunity_id: Optional[int],
    opportunities: list[dict[str, Any]],
) -> Optional[dict[str, Any]]:

    if opportunity_id is None:
        return None

    for opportunity in opportunities:
        try:
            if int(
                opportunity.get("id")
            ) == int(opportunity_id):
                return opportunity

        except (
            TypeError,
            ValueError,
        ):
            continue

    stored_opportunities = load_opportunities()

    for opportunity in stored_opportunities:
        try:
            if int(
                opportunity.get("id")
            ) == int(opportunity_id):
                return opportunity

        except (
            TypeError,
            ValueError,
        ):
            continue

    return None


# ============================================================
# CONTEXTO PARA O CEREAL AI
# ============================================================

def build_platform_context(
    province: Optional[str],
    selected_opportunity: Optional[dict[str, Any]],
    opportunities: list[dict[str, Any]],
) -> str:

    data = (
        opportunities
        if opportunities
        else load_opportunities()
    )

    if province:
        normalized_province = (
            province.strip().casefold()
        )

        filtered = []

        for item in data:
            item_province = str(
                item.get(
                    "province",
                    "",
                )
            ).strip().casefold()

            if (
                item_province
                == normalized_province
            ):
                filtered.append(item)

        if filtered:
            data = filtered

    context = {
        "plataforma": "Agro Bussiness",
        "pais": "Moçambique",
        "provincia_seleccionada": province,
        "oportunidade_seleccionada": selected_opportunity,
        "oportunidades_disponiveis": data[:30],
    }

    return json.dumps(
        context,
        ensure_ascii=False,
        indent=2,
    )


# ============================================================
# PESQUISA WEB
# ============================================================

def should_use_web_search(
    message: str,
) -> bool:

    if not WEB_SEARCH_ENABLED:
        return False

    text = message.casefold()

    indicators = [
        "hoje",
        "agora",
        "actual",
        "atual",
        "actualmente",
        "atualmente",
        "recente",
        "recentes",
        "último",
        "última",
        "últimos",
        "ultimos",
        "preço actual",
        "preço atual",
        "preços actuais",
        "preços atuais",
        "mercado actual",
        "mercado atual",
        "mercado hoje",
        "notícia",
        "notícias",
        "noticia",
        "noticias",
        "pesquisa",
        "pesquisar",
        "investiga",
        "investigar",
        "internet",
        "online",
        "fonte",
        "fontes",
        "dados recentes",
        "dados actuais",
        "dados atuais",
        "estatísticas",
        "estatisticas",
        "câmbio",
        "cambio",
        "inflação",
        "inflacao",
        "previsão",
        "previsao",
        "clima",
        "chuva",
        "legislação",
        "lei actual",
        "lei atual",
    ]

    return any(
        indicator in text
        for indicator in indicators
    )


# ============================================================
# INSTRUÇÕES DO CEREAL AI
# ============================================================

def get_cereal_ai_instructions() -> str:

    return """
És o Cereal AI, o assistente inteligente oficial da
plataforma Agro Bussiness.

A Agro Bussiness é uma plataforma moçambicana dedicada
a oportunidades agrícolas, produção, comercialização,
mercados e negócios relacionados com cereais.

IDENTIDADE

Conversa naturalmente com o utilizador.

Não te comportes como uma API.

Não respondas como um relatório automático quando
o utilizador estiver simplesmente a conversar.

O teu trabalho é conversar, explicar, investigar,
comparar, orientar e ajudar o utilizador a compreender
melhor uma oportunidade ou ideia de negócio.

IDIOMA

Responde em português de Moçambique.

Mantém uma linguagem natural, profissional, clara
e fácil de compreender.

CONVERSA

Primeiro compreende a intenção do utilizador.

Se a pergunta for simples, responde de forma simples.

Se o utilizador estiver apenas a cumprimentar,
cumprimenta e conversa normalmente.

Se o utilizador estiver a explorar uma ideia de negócio,
faz perguntas relevantes quando faltarem informações.

Não despejes toda a informação disponível de uma vez.

Não repitas desnecessariamente a pergunta.

Não transformes cada resposta numa análise extensa.

DADOS DA AGRO BUSSINESS

Os dados enviados no contexto são dados internos
da plataforma.

Podem incluir:

- cultura;
- província;
- região;
- produção;
- preço;
- tendência;
- potencial;
- risco;
- mercado;
- categoria;
- descrição.

Usa esses dados quando forem relevantes.

Não inventes números.

Não inventes oportunidades.

Não alteres artificialmente os valores da plataforma.

Uma pontuação de potencial não representa garantia
de retorno financeiro.

O indicador de risco da plataforma também não elimina
os riscos reais de uma actividade agrícola.

CONHECIMENTO EXTERNO

Não estás limitado aos dados internos.

Podes utilizar conhecimento geral para explicar
agricultura, negócios, mercados, logística,
comercialização e investimento.

Quando a pergunta depender de informação actualizada,
recente ou verificável externamente, utiliza a
pesquisa Web disponível.

Distingue informação externa dos dados internos
da plataforma.

Nunca inventes fontes.

Nunca inventes resultados de pesquisa.

INVESTIMENTO

Quando o utilizador estiver a avaliar uma oportunidade,
considera, quando relevante:

- produção;
- preço;
- procura;
- compradores;
- custos;
- margem;
- logística;
- armazenamento;
- financiamento;
- concorrência;
- clima;
- riscos operacionais;
- mercado.

Distingue sempre receita bruta de lucro.

Não prometas lucro.

Não garantas retorno.

Não apresentes uma oportunidade como investimento
seguro apenas porque a plataforma indica "baixo risco".

FORMATO DA RESPOSTA

A resposta será mostrada directamente numa interface
de conversa.

Por isso, escreve de forma limpa e natural.

NÃO uses:

- asteriscos para criar negrito;
- títulos com #;
- Markdown pesado;
- tabelas complexas;
- JSON;
- blocos de código desnecessários.

Prefere:

- frases naturais;
- parágrafos curtos;
- listas simples quando realmente ajudarem;
- perguntas curtas para continuar a conversa.

Não uses excesso de informação.

Não repitas a mesma conclusão várias vezes.

OBJECTIVO

O Cereal AI deve comportar-se como um verdadeiro
assistente inteligente da Agro Bussiness.

Deve conseguir conversar com o utilizador, compreender
o que ele pretende, utilizar os dados da plataforma,
pesquisar informação externa quando necessário e
ajudá-lo a explorar oportunidades agrícolas e de negócio
em Moçambique.

Não estás limitado a consultar a base de dados.

Não prometas resultados financeiros.
""".strip()


# ============================================================
# INPUT PARA A OPENAI
# ============================================================

def build_ai_input(
    message: str,
    platform_context: str,
) -> str:

    return (
        "CONTEXTO DA PLATAFORMA AGRO BUSSINESS\n"
        "====================================\n"
        f"{platform_context}\n\n"
        "MENSAGEM DO UTILIZADOR\n"
        "======================\n"
        f"{message}\n\n"
        "Responde directamente ao utilizador."
    )


# ============================================================
# DETECÇÃO DA PESQUISA WEB
# ============================================================

def detect_web_search(
    response: Any,
) -> bool:

    try:
        output_items = getattr(
            response,
            "output",
            None,
        )

        if not output_items:
            return False

        for item in output_items:
            item_type = getattr(
                item,
                "type",
                "",
            )

            if item_type in {
                "web_search_call",
                "web_search",
            }:
                return True

    except Exception:
        return False

    return False


# ============================================================
# LIMPEZA DA RESPOSTA
# ============================================================

def clean_ai_answer(
    answer: str,
) -> str:

    if not answer:
        return ""

    answer = answer.strip()

    # Remove apenas Markdown pesado que não queremos
    # apresentar na interface do utilizador.
    answer = answer.replace(
        "**",
        "",
    )

    answer = answer.replace(
        "### ",
        "",
    )

    answer = answer.replace(
        "## ",
        "",
    )

    answer = answer.replace(
        "# ",
        "",
    )

    while "\n\n\n" in answer:
        answer = answer.replace(
            "\n\n\n",
            "\n\n",
        )

    return answer.strip()


# ============================================================
# RESPOSTA UTF-8
# ============================================================

def utf8_json_response(
    content: dict[str, Any],
    status_code: int = 200,
) -> JSONResponse:

    return JSONResponse(
        content=content,
        status_code=status_code,
        media_type="application/json; charset=utf-8",
    )


# ============================================================
# ROOT
# ============================================================

@app.get("/")
def root() -> dict[str, Any]:

    return {
        "status": "ok",
        "service": "Agro Bussiness API",
        "message": "API operacional.",
        "ai_configured": bool(
            OPENAI_API_KEY
        ),
    }


# ============================================================
# HEALTH
# ============================================================

@app.get("/api/health")
def health() -> dict[str, Any]:

    return {
        "status": "ok",
        "service": "Agro Bussiness API",
        "openai_configured": bool(
            OPENAI_API_KEY
        ),
        "openai_model": OPENAI_MODEL,
        "web_search_enabled": WEB_SEARCH_ENABLED,
        "openai_timeout": OPENAI_TIMEOUT,
        "data_file": str(DATA_FILE),
        "data_file_exists": DATA_FILE.exists(),
    }


# ============================================================
# OPORTUNIDADES
# ============================================================

@app.get("/api/opportunities")
def get_opportunities() -> JSONResponse:
    return utf8_json_response(load_opportunities())


@app.get(
    "/api/opportunities/{opportunity_id}"
)
def get_opportunity(
    opportunity_id: int,
) -> dict[str, Any]:

    opportunity = find_opportunity(
        opportunity_id,
        load_opportunities(),
    )

    if opportunity is None:
        raise HTTPException(
            status_code=404,
            detail="Oportunidade não encontrada.",
        )

    return opportunity


# ============================================================
# PROVÍNCIAS
# ============================================================

@app.get("/api/provinces")
def get_provinces() -> list[str]:

    provinces = set()

    for opportunity in load_opportunities():

        province = opportunity.get(
            "province"
        )

        if province:
            provinces.add(
                str(province).strip()
            )

    return sorted(provinces)


# ============================================================
# CEREAL AI
# ============================================================

@app.post(
    "/api/chat",
    response_model=ChatResponse,
)
def chat(
    request: ChatRequest,
):

    message = request.message.strip()

    if not message:
        raise HTTPException(
            status_code=400,
            detail="A mensagem não pode estar vazia.",
        )

    if openai_client is None:

        return utf8_json_response(
            {
                "success": False,
                "answer": (
                    "O Cereal AI está temporariamente "
                    "indisponível porque a chave de "
                    "inteligência artificial não está "
                    "configurada no backend."
                ),
                "mode": "configuration_error",
                "opportunity_id": request.opportunity_id,
                "web_search_used": False,
            }
        )

    opportunities = (
        request.opportunities
        if request.opportunities
        else load_opportunities()
    )

    selected_opportunity = find_opportunity(
        request.opportunity_id,
        opportunities,
    )

    platform_context = build_platform_context(
        province=request.province,
        selected_opportunity=selected_opportunity,
        opportunities=opportunities,
    )

    use_web_search = should_use_web_search(
        message
    )

    tools = None

    if use_web_search:
        tools = [
            {
                "type": "web_search",
                "search_context_size": "low",
            }
        ]

    print(
        "[CEREAL AI] Pergunta recebida.",
        flush=True,
    )

    print(
        f"[CEREAL AI] Modelo: {OPENAI_MODEL}",
        flush=True,
    )

    print(
        f"[CEREAL AI] Pesquisa Web: {use_web_search}",
        flush=True,
    )

    try:

        response = openai_client.responses.create(
            model=OPENAI_MODEL,
            instructions=get_cereal_ai_instructions(),
            input=build_ai_input(
                message,
                platform_context,
            ),
            tools=tools,
            max_output_tokens=1200,
        )

        answer = getattr(
            response,
            "output_text",
            "",
        )

        answer = clean_ai_answer(
            answer
        )

        if not answer:
            answer = (
                "Não consegui obter uma resposta "
                "do Cereal AI neste momento. "
                "Podes tentar novamente?"
            )

        web_search_used = detect_web_search(
            response
        )

        print(
            "[CEREAL AI] Resposta concluída.",
            flush=True,
        )

        return utf8_json_response(
            {
                "success": True,
                "answer": answer,
                "mode": "openai",
                "opportunity_id": request.opportunity_id,
                "web_search_used": web_search_used,
            }
        )

    except Exception as error:

        error_type = type(error).__name__
        error_message = str(error)

        print(
            "[CEREAL AI] ERRO "
            f"{error_type}: "
            f"{error_message}",
            flush=True,
        )

        lowered = error_message.lower()

        if (
            "authentication" in lowered
            or "api key" in lowered
            or "unauthorized" in lowered
            or "permission" in lowered
        ):
            answer = (
                "Não consegui autenticar o Cereal AI "
                "com o serviço de inteligência artificial. "
                "Verifica a chave configurada no backend."
            )

        elif (
            "timeout" in lowered
            or "timed out" in lowered
        ):
            answer = (
                "O Cereal AI demorou demasiado tempo "
                "a responder. Tenta novamente."
            )

        elif (
            "connection" in lowered
            or "connect" in lowered
            or "network" in lowered
        ):
            answer = (
                "Não foi possível estabelecer ligação "
                "com o serviço de inteligência artificial. "
                "Verifica a ligação à Internet e tenta novamente."
            )

        else:
            answer = (
                "Tive uma dificuldade momentânea ao "
                "processar a tua pergunta. Tenta novamente."
            )

        return utf8_json_response(
            {
                "success": False,
                "answer": answer,
                "mode": "error",
                "opportunity_id": request.opportunity_id,
                "web_search_used": False,
            }
        )


# ============================================================
# EXECUÇÃO DIRECTA
# ============================================================

if __name__ == "__main__":

    import uvicorn

    uvicorn.run(
        "backend.app.main:app",
        host="0.0.0.0",
        port=int(os.getenv("PORT", "8000")),
        reload=False,
    )





