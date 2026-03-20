import { useState } from "react"
import { useTodo } from "../TodoContext"


function TodoFrom() {
  const [todo, setTodo] = useState("")
  const {addTodo} = useTodo()
  const add = (e)=>{
    e.preventDefault()
    if(!todo) return 
    addTodo({todo, completed: false})
    setTodo("")
  }
  return (
    <form onSubmit={add}  className="flex">
          <input
              type="text"
              placeholder="Write Todo..."
              className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
              value={todo}
              onChange={(e) => setTodo(e.target.value)}
          />
          <button type="submit" className="rounded-r-lg px-3 py-1.5 bg-blue-600 text-white shrink-0 font-semibold duration-150 hover:bg-blue-700 cursor-pointer">
              Add
          </button>
      </form>
  )
}

export default TodoFrom
