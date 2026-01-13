import React, { useEffect, useState } from "react";
import { getAllTasks, addTask, deleteTask, updateTask } from "./todoDB";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [activeTab, setActiveTab] = useState("active");

  useEffect(() => {
    getAllTasks().then((storedTasks) => setTasks(storedTasks));
  }, []);

  const handleAddTask = async () => {
    if (!title || !description) return;

    const newTask = { title, description, status: "active" };
    await addTask(newTask);
    const updatedTasks = await getAllTasks();
    setTasks(updatedTasks);
    setTitle("");
    setDescription("");
  };

  const handleComplete = async (task) => {
    const updatedTask = { ...task, status: "completed" };
    await updateTask(updatedTask);
    setTasks((prev) => prev.map((t) => (t.id === task.id ? updatedTask : t)));
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => task.status === activeTab);

  return (
    <div className="relative w-full flex justify-center items-start p-6 mt-16">
      <div className="w-full max-w-lg bg-zinc-400 rounded-xl shadow-lg p-8 transition-[height] duration-300 ease-in-out">
        <h1 className="text-3xl text-white font-bold mb-6 text-center">Task Manager</h1>

        {/* Tabs */}
        <div className="flex justify-center gap-6 mb-6">
          <button
            onClick={() => setActiveTab("active")}
            className={`text-white ${activeTab === "active" ? "font-bold underline" : "hover:underline"}`}
          >
            Current
          </button>
          <button
            onClick={() => setActiveTab("completed")}
            className={`text-white ${activeTab === "completed" ? "font-bold underline" : "hover:underline"}`}
          >
            Completed
          </button>
        </div>

        {/* Input Row */}
        <div className="flex gap-4 mb-6">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="border-2 p-2 rounded w-1/3 border-white"
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="border-2 p-2 rounded flex-1 border-white"
          />
          <button
            onClick={handleAddTask}
            className="bg-gray-500 text-white px-4 rounded hover:bg-gray-600 transition-all"
          >
            Add
          </button>
        </div>

        <div className="border-b-2 m-3"></div>

        {/* Task List */}
        <ul className="space-y-4">
          {filteredTasks.map((task) => (
            <li key={task.id} className="flex items-center justify-between bg-zinc-700 p-4 rounded shadow text-white">
              <div className="flex-1">
                <h3 className={`font-semibold ${task.status === "completed" ? "line-through text-white/60" : ""}`}>
                  {task.title}
                </h3>
                <p className={`text-sm ${task.status === "completed" ? "line-through text-white/60" : "text-white"}`}>
                  {task.description}
                </p>
              </div>

              <div className="flex gap-3">
                {task.status === "active" && <input type="checkbox" onChange={() => handleComplete(task)} />}
                <button
                  onClick={() => handleDelete(task.id)}
                  className="text-red-500 cursor-pointer hover:underline transition-all"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
