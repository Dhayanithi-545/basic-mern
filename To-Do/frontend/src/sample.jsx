import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000";  // Replace with your backend URL if deployed

export default function MyTodo() {
  const [todos, setTodos] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [description, setDescription] = useState("");

  // ✅ Fetch all To-Dos when component loads
  useEffect(() => {
    axios.get(`${API_URL}/mytodo`)
      .then(response => {
        setTodos(response.data.tasks);
      })
      .catch(error => {
        console.error("Error fetching todos:", error);
      });
  }, []);
  

  // ✅ Add a new To-Do
  const addTodo = async () => {
    if (!taskName || !description) {
      alert("Please enter both task name and description.");
      return;
    }
  
    try {
      const response = await axios.post(`${API_URL}/mytodo`, {
        taskName,
        description
      });
  
      setTodos([...todos, response.data.task]); 
      setTaskName(""); 
      setDescription("");
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };
  

  return (
    <div>
      <h2>My To-Do List</h2>
      <input
        type="text"
        placeholder="Task Name"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={addTodo}>Add Task</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <strong>{todo.taskName}</strong>: {todo.description}
          </li>
        ))}
      </ul>
    </div>
  );
}
