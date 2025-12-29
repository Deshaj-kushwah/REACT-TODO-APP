import { useState } from "react";

function List({ task, priority, defaults }) {
    let [tasks, setTasks] = task;
    let [priorityList, setPriority] = priority;
    const [editIndex, setEditIndex] = useState(-1);
    const [editData, setEditData] = useState({});

    // Search and Filter States
    const [searchTerm, setSearchTerm] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("All");

    // Filter tasks based on status, search term, and priority
    const filteredTasks = tasks.filter((item) => {
        // 1. Status Filter
        const statusMatch = defaults === "Total" ? true : item.status === defaults;

        // 2. Search Filter (Case insensitive)
        const searchMatch = item.title.toLowerCase().includes(searchTerm.toLowerCase());

        // 3. Priority Filter
        const priorityMatch = priorityFilter === "All" ? true : item.pId == priorityFilter; // Loose equality for string vs number pId

        return statusMatch && searchMatch && priorityMatch;
    });

    const sortedTasks = [...filteredTasks].sort((a, b) => { return a.pId - b.pId; });

    function toggledetail(t, status) {
        let index = tasks.findIndex((tas) => { return tas.title == t.title });
        if (index === -1) return;
        const newTasks = [...tasks];
        const updatedTask = { ...t, status: status };
        newTasks.splice(index, 1, updatedTask);
        setTasks(newTasks);
    }

    function handleDelete(t) {
        if (window.confirm("Are you sure you want to delete this task?")) {
            const newTasks = tasks.filter(item => item !== t);
            setTasks(newTasks);
        }
    }

    function handleEdit(t, index) {
        setEditIndex(index);
        setEditData({ ...t });
    }

    function handleSave(originalTask) {
        // Find index in the main tasks array
        let index = tasks.findIndex((tas) => tas === originalTask);
        if (index === -1) return;

        const newTasks = [...tasks];
        newTasks[index] = editData;
        setTasks(newTasks);
        setEditIndex(-1);
    }

    function handleCancel() {
        setEditIndex(-1);
    }

    return <>
        <center><h2 className="mt-4 bg-warning" style={{ borderRadius: "15px", width: "97vw", height: "7vh", textAlign: "center", boxShadow: "4px 4px 4px grey" }}>Available Tasks</h2></center>

        <div className="container mt-3">
            <div className="row">
                <div className="col-md-6">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search tasks..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="col-md-6">
                    <select
                        className="form-select"
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                    >
                        <option value="All">All Priorities</option>
                        {priorityList && priorityList.map((p) => (
                            <option key={p.id} value={p.id}>{p.Value}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>

        <div className="container listTask mt-3">
            <table className="table mt-4">
                <thead>
                    <tr>
                        <th>S.NO </th>
                        <th>Title </th>
                        <th>Priority </th>
                        <th>Date </th>
                        <th>Status </th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {sortedTasks.map((task, index) => {
                        const isEditing = editIndex === index;
                        return (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={editData.title}
                                            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                                        />
                                    ) : (
                                        task.title
                                    )}
                                </td>
                                <td>
                                    {isEditing ? (
                                        <select
                                            className="form-select"
                                            value={editData.pId}
                                            onChange={(e) => setEditData({ ...editData, pId: e.target.value })}
                                        >
                                            {priorityList.map(p => (
                                                <option key={p.id} value={String(p.id)}>{p.Value}</option>
                                            ))}
                                        </select>
                                    ) : (
                                        priorityList.find(detail => { return task.pId == detail.id })?.Value || "Unknown"
                                    )}
                                </td>
                                <td>{task.date}</td>
                                <td>
                                    {task.status == "Active" ?
                                        <button onClick={() => toggledetail(task, "Deactive")} className="btn btn-outline-danger state btn-sm">Deactive</button> :
                                        <button onClick={() => toggledetail(task, "Active")} className="btn btn-primary state btn-sm">Active</button>
                                    }
                                </td>
                                <td>
                                    {isEditing ? (
                                        <div className="d-flex gap-2">
                                            <button className="btn btn-success btn-sm" onClick={() => handleSave(task)}>Save</button>
                                            <button className="btn btn-secondary btn-sm" onClick={handleCancel}>Cancel</button>
                                        </div>
                                    ) : (
                                        <div className="d-flex gap-2">
                                            <button className="btn btn-warning btn-sm" onClick={() => handleEdit(task, index)}>Edit</button>
                                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(task)}>Delete</button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    </>
}
export default List;