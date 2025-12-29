// import React from "react";
import { useState } from "react";
function AddTask({ task, defaults, priorityList }) {
  let [tasks, setTasks] = task;
  let [defaultStatus, setStatus] = defaults;
  const [isCreating, setIsCreating] = useState(false); // Toggle form
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState("3"); // Default Low

  const total = tasks.length;
  let active = tasks.filter((ta) => { return ta.status == "Active" });
  let Deactive = tasks.filter((ta) => { return ta.status == "Deactive" });

  const handleCreate = () => {
    if (!newTaskTitle.trim()) return;
    const newTask = {
      title: newTaskTitle,
      pId: newTaskPriority,
      status: "Active",
      date: new Date().toLocaleDateString()
    };
    setTasks([...tasks, newTask]);
    setNewTaskTitle("");
    setIsCreating(false);
  };

  return <>
    <div className="container for mt-3">
      <div className="d-flex justify-content-between" style={{ backgroundColor: "white" }}>
        <div className="mt-2" style={{ marginLeft: "20px" }}>
          <h2 style={{ fontWeight: "700", marginBottom: "-3px" }}>Insights Here</h2>
          <p>Look activity with calculation </p>
        </div>
        <div className="mt-3" style={{ marginRight: "10px", width: "30%", alignItems: "center", justifyContent: "end", display: "flex", gap: "10px" }}>
          <button className="btn btn-primary" onClick={() => setIsCreating(!isCreating)}>
            {isCreating ? "Cancel" : "Create Task"}
          </button>
        </div>
      </div>

      {isCreating && (
        <div className="card p-3 mb-3 mx-3" style={{ backgroundColor: "#f8f9fa" }}>
          <h4>New Task</h4>
          <div className="mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Task Title"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
            />
          </div>
          <div className="mb-2">
            <select
              className="form-select"
              value={newTaskPriority}
              onChange={(e) => setNewTaskPriority(e.target.value)}
            >
              {priorityList && priorityList.map(p => (
                <option key={p.id} value={p.id}>{p.Value}</option>
              ))}
            </select>
          </div>
          <button className="btn btn-success" onClick={handleCreate}>Save Task</button>
        </div>
      )}

      <div>
        <button className="but" onClick={() => setStatus("Total")} disabled={defaultStatus == "Total" ? true : false} style={{ backgroundColor: "#bbdefb" }}>Total  ( {total} )*</button>
        <button className="but" onClick={() => setStatus("Active")} disabled={defaultStatus == "Active" ? true : false} style={{ backgroundColor: "#c2f8cb" }}>Active ( {active.length} )*</button>
        <button className="but" onClick={() => setStatus("Deactive")} disabled={defaultStatus == "Deactive" ? true : false} style={{ backgroundColor: "#e0e1dd" }}>Deactive ( {Deactive.length} )*</button>

      </div>

    </div>
  </>
}
export default AddTask;