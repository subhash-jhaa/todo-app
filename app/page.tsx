"use client";
import { useEffect, useState } from "react";

export default function Home(){

  type todo= {
    id:string,
    text:string,
    completed:boolean;
  }

  
  const [todos, setTodos] = useState<todo[]>([]);
  const [input, setInput] = useState("");

  const addTodo=()=>{
    if(!input.trim()) return;

    const newTodo : todo ={
      id:crypto.randomUUID(),
      text :input,
      completed:false,
    };
    setTodos([...todos,newTodo]);
    setInput("");
  }

  const deleteTodo =(id:string) =>{
    setTodos(todos.filter((todo)=>
    todo.id !== id))
  }

  const toggleTodo =(id:string) =>{
    setTodos (
      todos.map((todo) =>({
        ...todo,
        completed: todo.id === id? ! todo.completed :false
      }))
    )
  }
  const total = todos.length;
  const completed =todos.filter((t)=>
  t.completed).length;
  const pending= total-completed; 

  useEffect(()=>{
    const stored = localStorage.getItem("todos");
    if(stored){
      setTodos(JSON.parse(stored));
    }

  },[])

  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos));

  },[todos]);
  
  return(
    <div>
      <h1>Todo App</h1>
      <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
      placeholder="Enter todo"
    />
    <button onClick={addTodo}>Add</button>
    <ul>
      {todos.map((todo)=>(
        <li key={todo.id}>
          {todo.text}
          <button onClick={()=> toggleTodo(todo.id)}>Completed</button>
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>

<div>
  <p>Total :{total}</p>
  <p>Completed :{completed}</p>
  <p>Pending : {pending}</p>
</div>
    </div>
  )
}