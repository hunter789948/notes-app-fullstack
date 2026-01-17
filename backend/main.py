from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


notes = []

class Note(BaseModel):
    id: int
    title: str
    content: str
    tags: List[str] = []

class NoteCreate(BaseModel):
    title: str
    content: str
    tags: List[str] = []

@app.get("/notes")
def get_notes():
    return notes

@app.post("/notes")
def create_note(note: NoteCreate):
    new_note = {
        "id": len(notes) + 1,
        "title": note.title,
        "content": note.content,
        "tags": note.tags
    }
    notes.append(new_note)
    return new_note

@app.delete("/notes/{note_id}")
def delete_note(note_id: int):
    for index, note in enumerate(notes):
        if note["id"] == note_id:
            deleted = notes.pop(index)
            return {"message": "Note deleted", "note": deleted}

    raise HTTPException(status_code=404, detail="Note not found")

@app.put("/notes/{note_id}")
def update_note(note_id: int, updated_note: NoteCreate):
    for note in notes:
        if note["id"] == note_id:
            note["title"] = updated_note.title
            note["content"] = updated_note.content
            note["tags"] = updated_note.tags
            return note

    raise HTTPException(status_code=404, detail="Note not found")
