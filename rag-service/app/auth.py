from fastapi import Header, HTTPException, status

from app.config import settings


def verify_internal_key(x_internal_key: str = Header(...)) -> None:
    """Guards every route so only the Spring Boot backend can call this
    service. This is a shared-secret header, not end-user auth — end users
    never talk to this service directly."""
    if x_internal_key != settings.internal_api_key:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid internal key",
        )
