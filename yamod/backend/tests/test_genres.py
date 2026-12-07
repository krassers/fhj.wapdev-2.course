from conftest import make_movie
from models import Genre, Person


def add_genre(session, name="Noir") -> Genre:
    genre = Genre(name=name)
    session.add(genre)
    session.commit()
    session.refresh(genre)
    return genre


def test_no_token(anonymous):
    assert anonymous.get("/api/genres/").status_code == 401


def test_reader_cannot_delete_a_genre(session, reader):
    genre = add_genre(session)
    assert reader.delete(f"/api/genres/{genre.id}/").status_code == 403


def test_editor_deletes_an_unused_genre(session, editor):
    genre = add_genre(session)
    assert editor.delete(f"/api/genres/{genre.id}/").status_code == 204
    assert editor.get(f"/api/genres/{genre.id}/").status_code == 404


def test_editor_cannot_delete_a_genre_in_use(session, editor):
    genre = add_genre(session)
    make_movie(session, "The Big Sleep", Person(name="Howard Hawks"), genres=[genre])
    assert editor.delete(f"/api/genres/{genre.id}/").status_code == 409
