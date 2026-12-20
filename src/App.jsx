
import { useState } from 'react'

import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [dark, setDark] = useState(false)

  function addtask(event) {
    event.preventDefault()
    const task = event.target.children[0].value
    console.log(setTasks([...tasks, task]))
  }

  return (
    <>
      <div className={dark ? "min-h-screen bg-gray-900 p-5" : "min-h-screen bg-gray-100 p-5"}>

        <h1 className={dark ? "text-3xl font-bold text-center mb-6 text-white" : "text-3xl font-bold text-center mb-6 text-black"}>
          Todo-List
        </h1>

        <button
          onClick={() => setDark(!dark)}
          className="bg-blue-500 text-white p-2 rounded-md mb-5"
        >
          {dark ? "Light Mode" : "Dark Mode"}
        </button>

        <form onSubmit={addtask} className="flex justify-center gap-2">

          <input
            type="text"
            className="border border-gray-300 p-2 rounded-md bg-white"
          />

          <button className="bg-blue-500 text-white px-4 py-2 rounded-md">
            Add-Todo
          </button>

        </form>

        <ul className="max-w-md mx-auto mt-5">

          {tasks.map((element) => {
            return (
              <li className={dark ? "bg-gray-700 text-white p-3 rounded-md mb-2" : "bg-white text-black p-3 rounded-md mb-2"}>
                {element}
              </li>
            )
          })}

        </ul>

      </div>
    </>
  )
}

export default App
