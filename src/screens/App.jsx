import '../App.css'
import { useState, useEffect } from 'react'
import axios from 'axios'
import Row from '../components/Row'
import { useUser } from '../context/useUser'

const url = "http://localhost:3001"

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])
  const { user } = useUser()


  useEffect(() => {
    // only fetch tasks when we have a token
    if (!user || !user.token) return
    const headers = { headers: { Authorization: user.token } }
    axios.get(url, headers)
      .then(response => {
        setTasks(response.data)
      })
      .catch(error => {
        alert(error.response.data ? error.response.data.message : error)
      })
  }, [user])

  const addTask = () => {
    const headers = { headers: { Authorization: user.token } }
    const newTask = { description: task }
    axios.post(url + "/create", { task: newTask }, headers)
      .then(response => {
        setTasks([...tasks, response.data])
        setTask('')
      })

  }

  const deleteTask = (deleted) => {
    const headers = { headers: { Authorization: user.token } }
    console.log(headers)
    axios.delete(url + "/delete/" + deleted, headers)
      .then(response => {
        setTasks(tasks.filter(item => item.id !== deleted))
      })

  }


  return (
    <div id="container">
      <h3>Todos</h3>
      <form>
        <input placeholder='Add new task'
          value={task}
          onChange={e => setTask(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault()
              addTask()
            }
          }}
        />
      </form>
      <ul>
        {
          tasks.map(item => (
            <Row item={item} key={item.id} deleteTask={deleteTask} />
          ))
        }
      </ul>
    </div>
  )
}
export default App
