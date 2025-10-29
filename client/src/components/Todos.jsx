import { useState, useEffect } from 'react'

// Dark themed Todos component with Edit/Delete buttons (UI + simple fetch calls)
export default function Todos() {
  const [input, setInput] = useState('')
  const [todos, setTodos] = useState([])

  const getTodos = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/gettodos')
      const data = await response.json()
      setTodos(data || [])
      console.log('Fetched todos:', data)
    } catch (error) {
      console.error('Error fetching todos:', error)
    }
  }

  useEffect(() => {
    getTodos()
  }, [])

  const handleAddTodo = async () => {
    if (!input.trim()) return
    try {
      const res = await fetch('http://localhost:3000/api/addtodo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: input }),
      })
      const data = await res.json()
      if (res.ok && data.todo) setTodos((prev) => [data.todo, ...prev])
      setInput('')
      console.log('Added:', data)
    } catch (error) {
      console.error('Add error:', error)
    }
  }

  const handleDeleteClick = async (task) => {
    // UI calls backend and updates state (keeps behaviour intact)
    try {
      const res = await fetch(`http://localhost:3000/api/deletetodo/${task._id}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        setTodos((prev) => prev.filter((t) => t._id !== task._id))
        console.log('Deleted todo:', task)
      }
    } catch (error) {
      console.error('Error deleting todo:', error)
    }
  }

  const handleEditClick = async (task) => {
    const newTitle = prompt('Edit task title:', task.title)
    if (!newTitle || newTitle.trim() === '' || newTitle === task.title) return

    try {
      const res = await fetch(`http://localhost:3000/api/edittodo/${task._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle }),
      })
      const data = await res.json()
      if (res.ok && data.todo) {
        setTodos((prev) => prev.map((t) => (t._id === data.todo._id ? data.todo : t)))
        console.log('Updated todo:', data)
      }
    } catch (error) {
      console.error('Error updating todo:', error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 to-gray-900 p-8">
      <div className="w-full max-w-3xl bg-gray-900/70 backdrop-blur-md border border-gray-800 rounded-3xl shadow-2xl p-8 transition-all duration-500">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-100 tracking-tight">My Todos</h1>
            <p className="text-sm text-gray-400">Dark theme • calm, focused interface</p>
          </div>
          <div className="text-sm text-gray-400">Total: <span className="text-indigo-400 font-medium">{todos.length}</span></div>
        </header>

        <form className="flex gap-3 mb-6" onSubmit={(e) => e.preventDefault()}>
          <input
            className="flex-1 bg-gray-800 text-gray-100 border border-gray-700 placeholder-gray-500 px-4 py-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            placeholder="Add a new task..."
            aria-label="New task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="button"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 rounded-lg shadow-lg transform hover:-translate-y-0.5 focus:translate-y-0 transition-all duration-200"
            onClick={handleAddTodo}
          >
            Add
          </button>
        </form>

        <ul className="space-y-4">
          {todos.map((task) => (
            <li key={task._id || task.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-900/60 to-gray-800/60 rounded-xl border border-gray-800 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-indigo-700 text-white rounded-full flex items-center justify-center font-semibold text-lg shadow-inner">{(task.title || '').charAt(0).toUpperCase()}</div>
                <div>
                  <div className="text-gray-100 font-medium">{task.title}</div>
                  <div className="text-xs text-gray-500">{task._id || ''}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleEditClick(task)}
                  className="group flex items-center gap-2 px-3 py-1.5 rounded-md border border-gray-700 bg-gray-800 text-gray-200 hover:bg-gray-700 transition"
                  title="Edit"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-300 group-hover:text-indigo-200 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                  <span className="text-sm text-gray-200">Edit</span>
                </button>

                <button
                  onClick={() => handleDeleteClick(task)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-red-700 text-white border border-red-600 hover:bg-red-600 transition shadow-sm"
                  title="Delete"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
                  </svg>
                  <span className="text-sm">Delete</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}