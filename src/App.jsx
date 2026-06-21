import React from 'react'
import Navbar from './components/Navbar'
import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import { useEffect } from 'react';
import { MdOutlineModeEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(true)
  
  useEffect(()=>{
    let todoString = localStorage.getItem("todos");
    if(todoString){

      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  },[])

  const saveToLS = (params) => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }
  

  const handleAdd = () => {
    

      setTodos([...todos,{id:uuidv4(),todo,isCompleted: false}])
      setTodo("")
      saveToLS();
      // console.log(todos)
    }
    const handleDelete = (e,id) => {
      console.log(id)
      let newTodos = todos.filter(item=>{
        return item.id!==id;
      })
      setTodos(newTodos)
      saveToLS();
      
    }
    const handleEdit  = (e,id) => {
      let t = todos.filter(item=>{
        return id===item.id
      })
      // console.log(t)
      setTodo(t[0].todo)
      let newTodos = todos.filter(item=>{
        return item.id!==id;
      })
      setTodos(newTodos)
      saveToLS();
      
      
      
    }

    const toggleFinished = (e) => {
      setShowFinished(!showFinished)
    }
    
    const handleChange  = (e) => {
      setTodo(e.target.value)
    }
    const handleCheckbox = (e)=>{
      let id = e.target.name;
      let index = todos.findIndex(item=>{
        return id ===item.id;
      })
      let newTodos = [...todos]
      newTodos[index].isCompleted = !newTodos[index].isCompleted;
      setTodos(newTodos)
      saveToLS();
  }
  

  return (
    <>
      <Navbar/>
      <div className="mx-3 md:container md:mx-auto my-5 p-5 bg-violet-100 rounded-xl min-h-[80vh] md:w-1/2">
      <h1 className='font-bold text-center text-3xl'>iTask - Manage your Todos at one place</h1>
        <div className="addTodo flex flex-col gap-4">
          <h2 className='font-bold text-lg'>Add a Todo</h2>
          <div className="flex gap-3">

            <input onChange={handleChange} value={todo} type="text" className='bg-white rounded-full w-full outline-none py-0.5 px-3'/>
              <button onClick={handleAdd} disabled={todo.length<=3} className='bg-violet-800 hover:bg-violet-950 p-4 py-2 text-sm font-bold text-white rounded-full cursor-pointer'>Save</button>
          </div>
        </div>
        <input className='my-4' id='show' onChange={toggleFinished} type="checkbox" checked={showFinished} /> 
         <label className='mx-2' htmlFor="show">Show Finished</label> 
         <div className='h-[1px] bg-black opacity-15 w-[90%] mx-auto my-2'></div>
          <h2 className='text-2xl font-bold'>Your Todos</h2>
        <div className="todos">
        {todos.length===0 && <div>No Todos to diplay</div>}
          {todos.map(item=>{

          
          return (showFinished || !item.isCompleted)&&<div key={item.id} className="todo w-full flex my-3 justify-between">
            <div className="flex gap-5">

            <input onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} name={item.id} />
            <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
            </div>
            <div className="buttons flex min-h-full">
               <button onClick={(e)=>{handleEdit(e,item.id)}} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 cursor-pointer'><MdOutlineModeEdit /></button>
              <button onClick={(e)=>{handleDelete(e,item.id)}} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 cursor-pointer'><MdDelete /></button>
            </div>

          </div>
          
          })}
        </div>
      </div>
    </>
  )
}

export default App
