import { useEffect, useState } from "react"
import TaskCard from "./components/TaskCard"
import type { ITask } from "../../../../interface"

const DisplayTodoList = () => {
  const [tasks, setTasks] = useState<ITask[]>(() => {
    const taskString = localStorage.getItem("todo-list")
    return taskString ? JSON.parse(taskString) : []
  })

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const taskString = await localStorage.getItem("todo-list")
        const todoList: ITask[] = taskString ? JSON.parse(taskString) : []
        setTasks(todoList)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }

    fetchTasks()
  }, [])

  console.log(tasks)

  return (
    <div>
      <h5>Todo-List</h5>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {tasks?.map((task, index) => (
          <TaskCard task={task} index={index} />
        ))}
      </div>
    </div>
  )
}

export default DisplayTodoList
