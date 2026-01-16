import { useEffect, useState } from "react"
import TaskCard from "./components/TaskCard"
import type { ITask } from "../../../../interface"

const DisplayTodoList = () => {
  const [tasks, setTasks] = useState<ITask[]>(() => {
    const taskString = localStorage.getItem("todo-list")
    return taskString ? JSON.parse(taskString) : []
  })
  const [searchKey, setSearchKey] = useState<string>("")
  const filterTasks = tasks.filter((task) =>
    task.title.toLocaleLowerCase().includes(searchKey)
  )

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

  const handleChangeForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setSearchKey(e.target.value.toLocaleLowerCase())
  }

  return (
    <div>
      <h5>Todo-List</h5>

      <input type='text' name='Search' onChange={handleChangeForm} />

      <div style={{ display: "flex", flexDirection: "column" }}>
        {filterTasks?.map((task, index) => (
          <TaskCard task={task} index={index} />
        ))}
      </div>
    </div>
  )
}

export default DisplayTodoList
