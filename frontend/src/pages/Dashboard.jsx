// import React, { useEffect, useState } from 'react'
// import { getUser, getTasks, createTask, updateTask, deleteTask } from '../services/api'

// function TaskCard({ task, onEdit, onDelete }) {
//   return (
//     <div className="bg-white rounded p-4 card-shadow">
//       <div className="flex items-start justify-between">
//         <div>
//           <h3 className="font-semibold">{task.title}</h3>
//           <p className="text-sm text-gray-600">{task.description}</p>
//         </div>
//         <div className="flex gap-2">
//           <button onClick={() => onEdit(task)} className="text-sm text-indigo-600">Edit</button>
//           <button onClick={() => onDelete(task.id)} className="text-sm text-red-600">Delete</button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default function Dashboard() {
//   const [user, setUser] = useState(null)
//   const [tasks, setTasks] = useState([])
//   const [filter, setFilter] = useState('')
//   const [form, setForm] = useState({ title: '', description: '', id: null })

//   useEffect(() => {
//     let mounted = true
//     async function fetch() {
//       try {
//         const u = await getUser()
//         if (mounted) setUser(u.data)
//       } catch (e) {
//         // ignore
//       }

//       try {
//         const res = await getTasks()
//         if (mounted && Array.isArray(res.data)) {
//           const normalized = res.data.map((it) => ({
//             id: it._id || it.id,
//             title: it.title,
//             description: it.description,
//             completed: it.completed,
//           }))
//           setTasks(normalized)
//         }
//       } catch (e) {
//         // If backend missing, fall back to local demo tasks
//         if (mounted && tasks.length === 0) {
//           setTasks([
//             { id: '1', title: 'Sample Task', description: 'This is a demo task' },
//             { id: '2', title: 'Another Task', description: 'Edit or delete me' },
//           ])
//         }
//       }
//     }
//     fetch()
//     return () => { mounted = false }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [])

//   function filteredTasks() {
//     if (!filter.trim()) return tasks
//     return tasks.filter(t => (t.title + ' ' + (t.description || '')).toLowerCase().includes(filter.toLowerCase()))
//   }

//   async function handleAddOrUpdate(e) {
//     e.preventDefault()
//     if (!form.title.trim()) return
//     if (form.id) {
//       // update
//       try {
//         await updateTask(form.id, { title: form.title, description: form.description })
//         setTasks(prev => prev.map(t => t.id === form.id ? { ...t, title: form.title, description: form.description } : t))
//         setForm({ title: '', description: '', id: null })
//       } catch (err) {
//         // update local state anyway
//         setTasks(prev => prev.map(t => t.id === form.id ? { ...t, title: form.title, description: form.description } : t))
//         setForm({ title: '', description: '', id: null })
//       }
//     } else {
//       // create
//       const payload = { title: form.title, description: form.description }
//       try {
//         const res = await createTask(payload)
//         const created = res.data
//         const item = { id: created._id || created.id, title: created.title, description: created.description, completed: created.completed }
//         setTasks(prev => [item, ...prev])
//       } catch (err) {
//         // optimistic fallback
//         const newTask = { id: Date.now().toString(), title: form.title, description: form.description }
//         setTasks(prev => [newTask, ...prev])
//       }
//       setForm({ title: '', description: '', id: null })
//     }
//   }

//   async function handleDelete(id) {
//     try {
//       await deleteTask(id)
//       setTasks(prev => prev.filter(t => t.id !== id))
//     } catch (err) {
//       setTasks(prev => prev.filter(t => t.id !== id))
//     }
//   }

//   function handleEdit(task) {
//     setForm({ id: task.id, title: task.title, description: task.description })
//   }

//   return (
//     <div >
//   <section className="bg-white p-4 rounded card-shadow -mt-6">
//         <h2 className="text-xl font-semibold">Dashboard</h2>
//         {user ? <p className="text-sm text-gray-600">Logged in as <strong>{user.name}</strong> ({user.email})</p> : <p className="text-sm text-gray-600">No user data</p>}
//       </section>

//       <section className="bg-white p-4 rounded card-shadow">
//         <h3 className="font-semibold mb-2">Tasks</h3>
//         <form onSubmit={handleAddOrUpdate} className="space-y-2 mb-4 max-w-xl">
//           <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full border rounded px-3 py-1.5 h-10" />
//           <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border rounded px-3 py-1.5 h-10" />
//           <div className="flex gap-2">
//             <button type="submit" className="bg-indigo-600 text-white px-3 py-1 rounded">{form.id ? 'Update' : 'Add'}</button>
//             {form.id && <button type="button" onClick={() => setForm({ title: '', description: '', id: null })} className="px-3 py-1 border rounded">Cancel</button>}
//           </div>
//         </form>

//         <div className="mb-4 max-w-md">
//           <input placeholder="Search tasks..." value={filter} onChange={(e) => setFilter(e.target.value)} className="w-full border rounded px-3 py-1.5 h-10" />
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//           {filteredTasks().map(task => (
//             <TaskCard key={task.id} task={task} onEdit={handleEdit} onDelete={handleDelete} />
//           ))}
//         </div>
//       </section>
//     </div>
//   )
// }

import React, { useEffect, useState } from 'react'
import { getUser, getTasks, createTask, updateTask, deleteTask } from '../services/api'

function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow hover:shadow-md transition">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-indigo-700">{task.title}</h3>
          <p className="text-sm text-gray-600">{task.description}</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => onEdit(task)}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="text-sm font-medium text-red-500 hover:text-red-700 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('')
  const [form, setForm] = useState({ title: '', description: '', id: null })

  useEffect(() => {
    let mounted = true
    async function fetch() {
      try {
        const u = await getUser()
        if (mounted) setUser(u.data)
      } catch (e) {}

      try {
        const res = await getTasks()
        if (mounted && Array.isArray(res.data)) {
          const normalized = res.data.map((it) => ({
            id: it._id || it.id,
            title: it.title,
            description: it.description,
            completed: it.completed,
          }))
          setTasks(normalized)
        }
      } catch (e) {
        if (mounted && tasks.length === 0) {
          setTasks([
            { id: '1', title: 'Sample Task', description: 'This is a demo task' },
            { id: '2', title: 'Another Task', description: 'Edit or delete me' },
          ])
        }
      }
    }
    fetch()
    return () => { mounted = false }
  }, [])

  function filteredTasks() {
    if (!filter.trim()) return tasks
    return tasks.filter(t => (t.title + ' ' + (t.description || '')).toLowerCase().includes(filter.toLowerCase()))
  }

  async function handleAddOrUpdate(e) {
    e.preventDefault()
    if (!form.title.trim()) return
    if (form.id) {
      try {
        await updateTask(form.id, { title: form.title, description: form.description })
        setTasks(prev => prev.map(t => t.id === form.id ? { ...t, title: form.title, description: form.description } : t))
        setForm({ title: '', description: '', id: null })
      } catch (err) {
        setTasks(prev => prev.map(t => t.id === form.id ? { ...t, title: form.title, description: form.description } : t))
        setForm({ title: '', description: '', id: null })
      }
    } else {
      const payload = { title: form.title, description: form.description }
      try {
        const res = await createTask(payload)
        const created = res.data
        const item = { id: created._id || created.id, title: created.title, description: created.description, completed: created.completed }
        setTasks(prev => [item, ...prev])
      } catch (err) {
        const newTask = { id: Date.now().toString(), title: form.title, description: form.description }
        setTasks(prev => [newTask, ...prev])
      }
      setForm({ title: '', description: '', id: null })
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTask(id)
      setTasks(prev => prev.filter(t => t.id !== id))
    } catch (err) {
      setTasks(prev => prev.filter(t => t.id !== id))
    }
  }

  function handleEdit(task) {
    setForm({ id: task.id, title: task.title, description: task.description })
  }

  return (
    <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 min-h-screen p-6 rounded-2xl">
      {/* User Info Section */}
      <section className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow mb-6">
        <h2 className="text-2xl font-semibold text-indigo-700 mb-1">Dashboard</h2>
        {user ? (
          <p className="text-sm text-gray-600">
            Logged in as <strong className="text-indigo-600">{user.name}</strong> ({user.email})
          </p>
        ) : (
          <p className="text-sm text-gray-500">No user data</p>
        )}
      </section>

      {/* Task Form */}
      <section className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow mb-6">
        <h3 className="text-lg font-semibold text-indigo-700 mb-4">Tasks</h3>
        <form onSubmit={handleAddOrUpdate} className="space-y-3 mb-6 max-w-xl">
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full border border-purple-200 focus:ring-2 focus:ring-indigo-400 focus:outline-none rounded-lg px-3 py-2 h-10 bg-white"
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border border-purple-200 focus:ring-2 focus:ring-indigo-400 focus:outline-none rounded-lg px-3 py-2 h-10 bg-white"
          />
          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-lg shadow hover:opacity-90 transition"
            >
              {form.id ? 'Update' : 'Add'}
            </button>
            {form.id && (
              <button
                type="button"
                onClick={() => setForm({ title: '', description: '', id: null })}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Search */}
        <div className="mb-6 max-w-md">
          <input
            placeholder="Search tasks..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full border border-purple-200 rounded-lg px-3 py-2 h-10 focus:ring-2 focus:ring-indigo-400 focus:outline-none bg-white"
          />
        </div>

        {/* Task Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTasks().map(task => (
            <TaskCard key={task.id} task={task} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      </section>
    </div>
  )
}
