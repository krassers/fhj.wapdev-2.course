"""The check every protected route runs. Authlight issues the tokens; this file verifies them."""

from typing import Annotated, Any

import jwt
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

# Authlight's public keys. A fixed address, never the one a token names in its header.
JWKS_URL = "http://127.0.0.1:8080/api/keys/"
CONTENT_EDITORS = "Content Editors"

bearer = HTTPBearer()
jwks_client = jwt.PyJWKClient(JWKS_URL)


def invalid_token() -> HTTPException:
    return HTTPException(401, "Invalid or expired token", {"WWW-Authenticate": "Bearer"})


def get_current_user(
    credentials: Annotated[HTTPAuthorizationCredentials, Depends(bearer)],
) -> dict[str, Any]:
    token = credentials.credentials
    try:
        signing_key = jwks_client.get_signing_key_from_jwt(token)
        claims = jwt.decode(token, signing_key.key, algorithms=["RS256"])
    except jwt.PyJWKClientConnectionError:
        raise HTTPException(503, "Authlight is not reachable on port 8080")
    except (jwt.PyJWKClientError, jwt.InvalidTokenError):
        raise invalid_token()
    if claims.get("token_type") != "access":
        raise invalid_token()
    return claims


CurrentUser = Annotated[dict[str, Any], Depends(get_current_user)]


def require_content_editor(user: CurrentUser) -> dict[str, Any]:
    if CONTENT_EDITORS not in user.get("groups", []):
        raise HTTPException(403, f"Only {CONTENT_EDITORS} may do this")
    return user


ContentEditor = Annotated[dict[str, Any], Depends(require_content_editor)]
