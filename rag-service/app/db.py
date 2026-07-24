import psycopg2
from pgvector.psycopg2 import register_vector

from app.config import settings

_connection = None


def get_connection():
    """Single lazily-created connection, reused across requests. Fine for a
    portfolio project; swap for a connection pool (e.g. psycopg2.pool or
    asyncpg) before this ever sees real concurrent traffic."""
    global _connection
    if _connection is None or _connection.closed:
        _connection = psycopg2.connect(settings.database_url)
        register_vector(_connection)
    return _connection
