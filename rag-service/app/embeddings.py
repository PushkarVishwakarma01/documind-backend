from functools import lru_cache

from google import genai
from google.genai import types

from app.config import settings


@lru_cache
def get_client() -> genai.Client:
    # Lazy singleton: don't touch the network or require a key until the
    # first real call, so the service can boot (and /health can respond)
    # even before GEMINI_API_KEY is configured.
    return genai.Client(api_key=settings.gemini_api_key)


def embed(text: str, task_type: str = "RETRIEVAL_QUERY") -> list[float]:
    resp = get_client().models.embed_content(
        model=settings.embedding_model,
        contents=text,
        config=types.EmbedContentConfig(
            task_type=task_type,
            output_dimensionality=settings.embedding_dimensions,
        ),
    )
    return resp.embeddings[0].values


def embed_many(texts: list[str], task_type: str = "RETRIEVAL_DOCUMENT") -> list[list[float]]:
    if not texts:
        return []
    resp = get_client().models.embed_content(
        model=settings.embedding_model,
        contents=texts,
        config=types.EmbedContentConfig(
            task_type=task_type,
            output_dimensionality=settings.embedding_dimensions,
        ),
    )
    return [e.values for e in resp.embeddings]


def generate_answer(question: str, context: str) -> str:
    resp = get_client().models.generate_content(
        model=settings.chat_model,
        contents=f"Context:\n{context}\n\nQuestion: {question}",
        config=types.GenerateContentConfig(
            system_instruction=(
                "Answer the question using only the provided context. "
                "If the context doesn't contain the answer, say so — "
                "don't make anything up."
            ),
        ),
    )
    return resp.text or ""
