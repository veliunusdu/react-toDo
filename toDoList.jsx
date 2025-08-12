import { useState } from 'react';

function ToDoList() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    const addTask = () => {
        if (newTask.trim()) {
            setTasks([...tasks, newTask]);
            setNewTask("");
        }
    };

    const deleteTask = (index) => {
        setTasks(tasks.filter((_, i) => i !== index));
    };

    const moveTaskUp = (index) => {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index - 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index - 1]];
            setTasks(updatedTasks);
        }
    };

    const moveTaskDown = (index) => {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index + 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index + 1]];
            setTasks(updatedTasks);
        }
    };

    return (
        <div className="todo-container">
            <h2 className="todo-header">To-Do List</h2>
            <div className="todo-input-section">
                <input
                    className="todo-input"
                    type="text"
                    placeholder="Add a new task"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                />
                <button className="todo-add-btn" onClick={addTask}>Add Task</button>
            </div>
            <ul className="todo-list">
                {tasks.map((task, index) => (
                    <li key={index} className="todo-item">
                        <span className="todo-text">{task}</span>
                        <button className="move-btn" onClick={() => moveTaskUp(index)} disabled={index === 0}>↑</button>
                        <button className="move-btn" onClick={() => moveTaskDown(index)} disabled={index === tasks.length - 1}>↓</button>
                        <button className="todo-delete-btn" onClick={() => deleteTask(index)}>×</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ToDoList;