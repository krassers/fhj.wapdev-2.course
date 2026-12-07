from datetime import date
from typing import Annotated

import pytest
from fastapi import Depends
from fastapi.security import HTTPAuthorizationCredentials
from fastapi.testclient import TestClient
from sqlalchemy.pool import StaticPool
from sqlmodel import Session, SQLModel, create_engine

from auth import bearer, get_current_user
from database import get_session
from main import app
from models import Movie

USERS = {
    "editor": {"username": "editor", "groups": ["Content Editors"], "token_type": "access"},
    "reader": {"username": "reader", "groups": [], "token_type": "access"},
}


def fake_user(credentials: Annotated[HTTPAuthorizationCredentials, Depends(bearer)]):
    return USERS[credentials.credentials]


@pytest.fixture
def session():
    engine = create_engine(
        "sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool
    )
    SQLModel.metadata.create_all(engine)
    with Session(engine) as session:
        app.dependency_overrides[get_session] = lambda: session
        app.dependency_overrides[get_current_user] = fake_user
        yield session
    app.dependency_overrides.clear()


@pytest.fixture
def editor(session):
    return TestClient(app, headers={"Authorization": "Bearer editor"})


@pytest.fixture
def reader(session):
    return TestClient(app, headers={"Authorization": "Bearer reader"})


@pytest.fixture
def anonymous(session):
    return TestClient(app)


def make_movie(session, title, director, genres=(), actors=(), **fields) -> Movie:
    movie = Movie(
        rank=fields.pop("rank", 1),
        title=title,
        description=fields.pop("description", ""),
        released=fields.pop("released", date(2020, 1, 1)),
        run_time=fields.pop("run_time", 100),
        rating=fields.pop("rating", 7.0),
        director=director,
        genres=list(genres),
        actors=list(actors),
        **fields,
    )
    session.add(movie)
    session.commit()
    session.refresh(movie)
    return movie
