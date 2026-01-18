import { useEffect, useState } from "react"
import TaskCard from "./components/TaskCard"
import type { ITask, OptionType } from "../../../../interface"

const DisplayTodoList = () => {
  const [tasks, setTasks] = useState<ITask[]>(() => {
    const taskString = localStorage.getItem("todo-list")
    return taskString ? JSON.parse(taskString) : []
  })
  const [searchKey, setSearchKey] = useState<string>("")
  const [statuses] = useState<string[]>(() => {
    const statuses = localStorage.getItem("status")

    return statuses ? JSON.parse(statuses) : []
  })
  const [status, setStatus] = useState<string>("")
  const statusOptions: OptionType[] = statuses.map((status) => {
    return { value: status, label: status }
  })
  statusOptions.push({ value: "", label: "" })
  const filterTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(searchKey) &&
      (status === "" || task.status === status),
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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setSearchKey(e.target.value.toLocaleLowerCase())
  }

  const handleChangeSelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(event.target.value)
  }

  return (
    <div style={{ width: "500px" }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <h5>Todo-List</h5>

        <input type='text' name='Search' onChange={handleChangeForm} />

        <label>
          Filter by status :
          <select value={status} onChange={handleChangeSelect}>
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {filterTasks?.map((task, index) => (
          <TaskCard task={task} index={index} />
        ))}
      </div>
    </div>
  )
}

export default DisplayTodoList
