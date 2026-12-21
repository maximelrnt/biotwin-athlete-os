from pathlib import Path
from fastapi.testclient import TestClient
from src.interfaces.api.rest.v1.main import app


def test_brain_graph_notes_and_query(tmp_path: Path, monkeypatch) -> None:
    db_file = tmp_path / "brain_test.db"
    monkeypatch.setenv("BIOTWIN_DB_PATH", str(db_file))
    client = TestClient(app)

    g_res = client.get("/api/v1/brain")
    assert g_res.status_code == 200
    body = g_res.json()
    assert len(body["nodes"]) >= 6
    assert len(body["edges"]) >= 5
    assert len(body["notes"]) >= 2

    n_res = client.post("/api/v1/brain/notes", json={"content": "Sensation fluide sur la piste en 4'04/km."})
    assert n_res.status_code == 200
    assert any("piste" in n["content"] for n in n_res.json()["notes"])

    q_res = client.post("/api/v1/brain/query", json={"query": "Quelle est ma VFC et récupération ?"})
    assert q_res.status_code == 200
    assert "VFC" in q_res.json()["answer"]
    assert len(q_res.json()["referencedNodeIds"]) >= 1
