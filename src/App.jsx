import { useState } from 'react'

import './App.css'

function App() {
  const [tasks, setTasks] = useState([])

  function addtask(event){
event.preventDefault()
const task = event.target.children[0].value
console.log(setTasks([...tasks , task]));

  }
  return (
    <>
    <h1>Todo-List</h1>
      <form onSubmit={addtask}>
        
        <input type="text" />
        <button>Add-Todo</button>

      </form>
      <ul>
        {tasks.map((element)=>{
          return(<li>{element}
            
          </li>)
        }) }
      </ul>
    </>
  )
}

export default App
