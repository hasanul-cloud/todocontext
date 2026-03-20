import { useEffect, useState } from "react";
import {TodoProvider} from "./Index"
import TodoFrom from "./components/TodoFrom";
import TodoItem from "./components/TodoItem";

function App() {

  const [todos, setTodos] = useState([])
  
  const addTodo = (todo)=>{
     setTodos((prev)=>[ {id: Date.now(), ...todo}, ...prev])
  }
  const updateTodo =(id, todo)=>{
     setTodos((prev)=>prev.map((prevTodo)=> prevTodo.id === id ? todo: prevTodo))
  }
  const deleteTodo =(id)=>{
      setTodos((prev)=> prev.filter((todo)=> todo.id !== id))
  } 
  const toggleComplete =(id)=>{
      setTodos((prev)=> prev.map((prevTodo)=> prevTodo.id === id ? {...prevTodo, completed: !prevTodo.completed} : prevTodo))
  }

   useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"))

    if (todos && todos.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTodos(todos)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])
  
  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
      <div className="bg-[url(https://i.pinimg.com/originals/1c/bb/f5/1cbbf5b81ee39836869018691f47db53.gif)] bg-cover min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto bg-gray-900 backdrop-blur-lg rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Add your opinion here.
          </h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoFrom/>
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            {todos.map((todo)=>(
              <div key={todo.id}
              className="w-full"
              >
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
