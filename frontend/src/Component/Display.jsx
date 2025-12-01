import { useState, useEffect } from "react";
import axios from "axios";
import "./Display.css";

function Display() {

  const [formData, setFormData] = useState("");
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchTodos = async () => {
    try {
      const res = await axios.get(
        "https://todo-backend-5g8n.onrender.com/api/todo/todoShow"
      );
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    if (editId) {
      await axios.put(
        `https://todo-backend-5g8n.onrender.com/api/todo/todoUpdate/${editId}`,
        { text: formData }
      );

      setEditId(null);
      setFormData("");
      fetchTodos();
      return;
    }

    await axios.post(
      "https://todo-backend-5g8n.onrender.com/api/todo/todoCreate",
      { text: formData }
    );

    setFormData("");
    fetchTodos();
  }

  async function handleDelete(id) {
    await axios.delete(
      `https://todo-backend-5g8n.onrender.com/api/todo/todoDelete/${id}`
    );
    fetchTodos();
  }

  async function handleRemoveAll() {
    await axios.delete(
      "https://todo-backend-5g8n.onrender.com/api/todo/deleteall"
    );
    fetchTodos();
  }

  function startUpdate(id, text) {
    setEditId(id);
    setFormData(text);
  }

  return (
    <div className="perent-div">
      <div className="todo">
        <div className="todo-maindiv">
          <h1>To Do List</h1>
          <form onSubmit={handleSubmit}>
            <input
              placeholder="Add Task"
              type="text"
              value={formData}
              onChange={(e) => setFormData(e.target.value)}
            />
            <button type="submit">
              ADD
            </button>
          </form>
        </div>
        <div>

          {data.length === 0 ? (
            <h3 className="no-items">No items in list</h3>
          ) : (
            <div className="task-div">
              <h2>Task List</h2>
              {data.map((item) => (
                <div key={item._id} className="todos-div">
                  <div className="todos-second-div">
                    <p className="todo-item">{item.text}</p>

                    <div className="todo-button">
                      <button
                        className="update-btn"
                        onClick={() => startUpdate(item._id, item.text)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <div className="removeall-btn">
                <button onClick={handleRemoveAll}>
                  Remove All Items
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default Display;
