import { useState } from "react";

const App = () => {
  // 1. Vazifalar ro'yxati
  const [tasks, setTasks] = useState([
    { id: 1, text: "Develop a todo app website", time: "12:00 AM, 01/06/2022", completed: false },
    { id: 2, text: "React Project 🖤", time: "11:59 PM, 01/06/2022", completed: true },
  ]);

  // 2. Filter va Modal holatlari uchun state'lar
  const [filter, setFilter] = useState("Hammasi");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 3. Modal ichidagi inputlar uchun state'lar
  const [taskText, setTaskText] = useState("");
  const [taskStatus, setTaskStatus] = useState("Incomplete"); // Yoki 'Complete'
  const [editId, setEditId] = useState(null); // Tahrirlanayotgan vazifa IDsi (agar bo'lsa)

  // --- FUNKSIYALAR ---

  // Checkbox bosilganda holatni o'zgartirish
  const handleCheckboxChange = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Modalni ochish (Yangi vazifa uchun)
  const openModalForAdd = () => {
    setEditId(null);
    setTaskText("");
    setTaskStatus("Incomplete");
    setIsModalOpen(true);
  };

  // Modalni ochish (Tahrirlash uchun)
  const openModalForEdit = (task) => {
    setEditId(task.id);
    setTaskText(task.text);
    setTaskStatus(task.completed ? "Complete" : "Incomplete");
    setIsModalOpen(true);
  };

  // Modal yopilganda inputlarni tozalash
  const closeModal = () => {
    setIsModalOpen(false);
    setTaskText("");
    setEditId(null);
  };

  // Formani saqlash (Ham Add, ham Edit shu yerda bajariladi)
  const handleSaveTask = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;

    const currentTime = new Date().toLocaleString("en-US", {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    if (editId) {
      // TAHRIRLASH (EDIT) MODE
      setTasks(
        tasks.map((task) =>
          task.id === editId
            ? { ...task, text: taskText, completed: taskStatus === "Complete" }
            : task
        )
      );
    } else {
      // YANGI QO'SHISH (ADD) MODE
      const newTask = {
        id: Date.now(),
        text: taskText,
        time: currentTime,
        completed: taskStatus === "Complete",
      };
      setTasks([...tasks, newTask]);
    }

    closeModal();
  };

  // O'chirish
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Filtrlash logikasi
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Qilingan") return task.completed === true;
    if (filter === "Endi Qilinadi") return task.completed === false;
    return true;
  });

  return (
    <>
      <div className="list">
        <h1 className="h11">TODO LIST</h1>
        <div className="lists">
          <div className="table">
            <button className="add" onClick={openModalForAdd}>
              Add Task
            </button>
            <select
              name="Select"
              id="select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="Hammasi">Hammasi</option>
              <option value="Qilingan">Qilingan</option>
              <option value="Endi Qilinadi">Endi qilinadi</option>
            </select>
          </div>

          <div className="title">
            {filteredTasks.length === 0 ? (
              <p style={{ textAlign: "center", color: "#888", marginTop: "20px" }}>
                Vazifalar topilmadi...
              </p>
            ) : (
              filteredTasks.map((task) => (
                <div className="info" key={task.id}>
                  <div className="info_text">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleCheckboxChange(task.id)}
                    />
                    <div className="texts">
                      <h1
                        style={{
                          textDecoration: task.completed ? "line-through" : "none",
                          color: task.completed ? "#888" : "#000",
                        }}
                      >
                        {task.text}
                      </h1>
                      <p>{task.time}</p>
                    </div>
                  </div>
                  <div className="info_btn">
                    <button className="btns" onClick={() => handleDeleteTask(task.id)}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M7 21q-.825 0-1.412-.587T5 19V6H4V4h5V3h6v1h5v2h-1v13q0 .825-.587 1.413T17 21zm2-4h2V8H9zm4 0h2V8h-2z" />
                      </svg>
                    </button>
                    <button className="btns" onClick={() => openModalForEdit(task)}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M3 21v-4.25L16.2 3.575q.3-.275.663-.425t.762-.15t.775.15t.65.45L20.425 5q.3.275.438.65T21 6.4q0 .4-.137.763t-.438.662L7.25 21zM17.6 7.8L19 6.4L17.6 5l-1.4 1.4z" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* --- MODAL OYNASI (Rasmda ko'rsatilgan dizayn uchun) --- */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-x" onClick={closeModal}>X</button>

            <h2>{editId ? "Edit Task" : "Add Task"}</h2>

            <form onSubmit={handleSaveTask}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={taskText}
                  onChange={(e) => setTaskText(e.target.value)}
                  placeholder="Develop a todo app website"
                  required
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  value={taskStatus}
                  onChange={(e) => setTaskStatus(e.target.value)}
                >
                  <option value="Incomplete">Incomplete</option>
                  <option value="Complete">Complete</option>
                </select>
              </div>

              <div className="modal-buttons">
                <button type="submit" className="btn-add-task">
                  {editId ? "Update Task" : "AddTask"}
                </button>
                <button type="button" className="btn-cancel" onClick={closeModal}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default App;