import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [modal, setModal] = useState(false);
  const [editid, setEditid] = useState(null);
  const [title, setTitle] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedMode = localStorage.getItem("darkMode");
    return savedMode === "true";
  });
  const [plans, setPlans] = useState(() => {
    const saved = localStorage.getItem("data");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
    localStorage.setItem("darkMode", isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDarkMode]);

  const addPlans = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const obj = {
      id: Math.floor(Math.random() * 999999999),
      title: title,
      isDone: false,
    };
    setPlans([...plans, obj]);
    setTitle("");
    setModal(false);
  };

  const deletePlans = (id) => {
    const filterPlans = plans.filter((item) => item.id !== id);
    setPlans(filterPlans);
  };

  const editPlans = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newPlans = plans.map((item) => {
      if (editid === item.id) {
        return { ...item, title: title };
      }
      return item;
    });
    setPlans(newPlans);
    setModal(false);
    setEditid(null);
    setTitle("");
  };

  const toggleDone = (id) => {
    const updatedPlans = plans.map((item) =>
      item.id === id ? { ...item, isDone: !item.isDone } : item,
    );
    setPlans(updatedPlans);
  };

  const filteredPlans = plans.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      {modal && (
        <div className="modal">
          <div className="modalForm">
            <h1>{editid ? "EDIT NOTE" : "NEW NOTE"}</h1>
            <input
              value={title}
              type="text"
              placeholder="Input your note..."
              onChange={(e) => setTitle(e.target.value)}
            />
            <div className="btns">
              <button
                className="cancel-btn"
                onClick={() => {
                  setModal(false);
                  setEditid(null);
                  setTitle("");
                }}
              >
                Cancel
              </button>
              <button
                className="apply-btn"
                onClick={editid ? editPlans : addPlans}
              >
                {editid ? "Edit" : "Apply"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="container">
        <div className="df">
          <h1 className="too">TODO LIST</h1>
          <div className="top">
            <div className="form">
              <input
                className="inputs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                type="text"
                placeholder="Search note..."
              />
              <button>
                <ion-icon name="search-outline"></ion-icon>
              </button>
            </div>
            <button
              className="darkmode"
              onClick={() => setIsDarkMode(!isDarkMode)}
            >
              <ion-icon
                name={isDarkMode ? "sunny-outline" : "moon-outline"}
              ></ion-icon>
            </button>
          </div>

          {filteredPlans.length > 0 ? (
            <ol>
              {filteredPlans.map((item) => {
                return (
                  <div className="row" key={item.id}>
                    <div className="tt">
                      <input
                        checked={item.isDone}
                        onChange={() => toggleDone(item.id)}
                        type="checkbox"
                        className="custom-checkbox"
                      />
                      <li
                        style={{
                          textDecoration: item.isDone ? "line-through" : "none",
                          opacity: item.isDone ? 0.6 : 1,
                        }}
                      >
                        {item.title}
                      </li>
                    </div>
                    <div className="btnp">
                      <button
                        className="pancil edit-icon"
                        onClick={() => {
                          setModal(true);
                          setEditid(item.id);
                          setTitle(item.title);
                        }}
                      >
                        <ion-icon name="pencil-outline"></ion-icon>
                      </button>
                      <button
                        className="pancil trash-icon"
                        onClick={() => deletePlans(item.id)}
                      >
                        <ion-icon name="trash-outline"></ion-icon>
                      </button>
                    </div>
                  </div>
                );
              })}
            </ol>
          ) : (
            <div className="empty-state">
              <img src="/Detective-check-footprint 1.png" alt="Empty" />
              <p>Hozircha rejalar yo'q</p>
            </div>
          )}
        </div>
        <button
          className="btn-add"
          onClick={() => {
            setTitle("");
            setEditid(null);
            setModal(true);
          }}
        >
          +
        </button>
      </div>
    </>
  );
}

export default App;
