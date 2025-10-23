import { useState, useEffect }  from "react" 
import React from "react"
import axios from "axios"

const API_URL = "http://localhost:7070"

const MyTodo = () => {

    const [todos, setTodos] = useState([])
    const [taskName, setTaskName] = useState("")
    const [description, setDescription] = useState("")

    useEffect (()=>{
        axios.get(`${API_URL}/mytodo`)
        .then(res => {
            setTodos(res.data.tasks)
        })
        .catch(error => {
            console.log(error)
        })
    }, [])

    const addTodo = async ()=> {
        if(!taskName || !description){
            alert("Please enter both Task and description field")
            return;
        }

        try {
            const response = await axios.post(`${API_URL}/mytodo`, {
                taskName,
                description
            });

            setTodos([...todos, response.data.task]);
            setTaskName("")
            setDescription("")
        } catch (error) {
            console.error("Error adding todo", error)
        }
    }
    
  return (
    <div>
      <h1>My To-Do List</h1>
      <input 
        type="text"
        placeholder="Enter Task Name"
        value={taskName}
        onChange={(e)=> setTaskName(e.target.value)}
       />

       <input
        type="text"
        placeholder="Enter description"
        value={description}
        onChange={(e)=> setDescription(e.target.value)}
        />

        <button onClick={addTodo} >Add task</button>

        <ul>
            {todos.map((todo)=>(
                <li key={todo._id} >
                   <span> <strong> {todo.taskName} </strong> : <p>{todo.description} </p>  <input type="checkbox" /></span> 
                </li>
            ))}
        </ul>
    </div>
  )
}

export default MyTodo
