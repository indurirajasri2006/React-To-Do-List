import React,{useState,useEffect} from "react";
import "./ToDoList.css";

function ToDoList(){

    const [tasks,setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });
    const [newTask,setNewTask] = useState("");

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    function handleInputChange(event){
        setNewTask(event.target.value);

    }

    function addTask() {


        if (newTask.trim() !== "") {

            const newTaskObject = {
                id: Date.now(),
                text: newTask.trim(),
                completed: false
            };

            setTasks(task => [...task, newTaskObject]);

            setNewTask("");
        }
    }

    function deleteTask(id){
        setTasks(t => t.filter(task => task.id !== id));
    }

    function moveTaskUp(id) {
        const index = tasks.findIndex(task => task.id === id);

        if (index > 0) {

            const updatedTasks = [...tasks];

            [updatedTasks[index], updatedTasks[index - 1]] =
            [updatedTasks[index - 1], updatedTasks[index]];

            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(id) {
        const index = tasks.findIndex(task => task.id === id);

        if (index < tasks.length - 1 && index !== -1) {

            const updatedTasks = [...tasks];

            [updatedTasks[index], updatedTasks[index + 1]] =
            [updatedTasks[index + 1], updatedTasks[index]];

            setTasks(updatedTasks);
        }
    }

    function editTask(id) {

        const updatedText = prompt("Enter updated task:");

        if (updatedText !== null && updatedText.trim() !== "") {

            setTasks(tasks =>
                tasks.map(task =>
                    task.id === id
                        ? {...task, text: updatedText.trim()}
                        : task
                )
            );

        } 
    }

    function toggleComplete(id) {

        setTasks(tasks =>
            tasks.map(task =>
                task.id === id
                    ? {...task, completed: !task.completed}
                    : task
            )
        );

    }

    return(<div className="to-do-list">
        <h1>To-Do-List</h1>

        <div>
            <input 
                type="text"
                placeholder="Enter a task..."
                value={newTask}
                onChange={handleInputChange}
            />
            <button 
                className="add-button"
                onClick={addTask}>
                ADD
            </button>
        </div>
        <ol>
            {tasks.map((task,index) => 
                <li key={task.id}>
                    <input 
                        type = "checkbox"
                        checked = {task.completed}
                        onChange = {() => toggleComplete(task.id)}
                    />
                    <span 
                        className="text"
                        style ={{
                            textDecoration: task.completed ? "line-through" : "none"

                        }}
                    >{task.text}</span>
                    <button
                        className="delete-button"
                        onClick={() => deleteTask(task.id)}>
                        Delete
                    </button>
                    <button
                        className="move-button"
                        onClick={() => moveTaskUp(task.id)}>
                        ☝️
                    </button>
                    <button
                        className="move-button"
                        onClick={() => moveTaskDown(task.id)}>
                        👇
                    </button>
                    <button
                        className="edit-button"
                        onClick={() => editTask(task.id)}>
                        Edit
                    </button>
                </li>
            )}

        </ol>
    </div>);
}
export default ToDoList