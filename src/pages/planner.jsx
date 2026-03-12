import axios from "axios";
import { useEffect, useState } from "react";

function Planner() {
  const [notes, setNotes] = useState([]);
  const [heading, setHeading] = useState("");
  const [description, setDescription] = useState("");

  async function fetchNotes() {
    const response = await axios({
      method: "GET",
      url: "https://69b293f5e06ef68ddd958caf.mockapi.io/notes",
    });
    console.log("notes", response);
    if (response.status == 200) {
      setNotes(response.data);
    }
  }

  async function addNotes() {
    const response = await axios({
      method: "POST",
      url: "https://69b293f5e06ef68ddd958caf.mockapi.io/notes",
      data: {
        tema: heading,
        text: description,
      },
    });
    console.log("add", response);
    if (response.status == 201 || response.status == 200) {
      alert("Заметка добавлена!");
      fetchNotes();
    }
  }
  async function deleteNotes(id) {
    const response = await axios({
      method: "DELETE",
      url: `https://69b293f5e06ef68ddd958caf.mockapi.io/notes/${id}`,
    });
    console.log("delete", response);
    if (response.status == 200) {
      alert("Заметка удалена!");
      fetchNotes();
    }
  }
  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <h1>Planner</h1>
                <div className="mb-3">
                  <label>Заголовок</label>
                  <input
                    type="text"
                    className="form-control"
                    onChange={(e) => {
                      setHeading(e.target.value);
                    }}
                  />
                </div>
                <div className="mb-3">
                  <label>Описание</label>
                  <textarea
                    className="form-control"
                    onChange={(e) => {
                      setDescription(e.target.value);
                    }}
                  ></textarea>
                </div>
                <button className="btn btn-primary" onClick={addNotes}>
                  Добавить
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <h1>Заметки</h1>
                {notes.length == 0 && (
                  <div class="spinner-border" role="status">
                    <span class="visually-hidden">Loading...</span>
                  </div>
                )}
                {notes.map((note) => {
                  return (
                    <div className="card">
                      <div className="card-body">
                        <h5>{note.tema}</h5>
                        <p>{note.text}</p>
                        <button
                          className="btn btn-danger"
                          onClick={() => {
                            deleteNotes(note.id);
                          }}
                        >
                          Удалить
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Planner;
