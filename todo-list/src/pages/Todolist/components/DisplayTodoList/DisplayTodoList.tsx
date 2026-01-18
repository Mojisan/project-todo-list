import { useEffect, useState } from "react"
import TaskCard from "./components/TaskCard"
import type { ITask, OptionType } from "../../../../interface"

const DisplayTodoList = () => {
  const [tasks, setTasks] = useState<ITask[]>(() => {
    const taskString = localStorage.getItem("todo-list")
    return taskString ? JSON.parse(taskString) : []
  })
  const [searchKey, setSearchKey] = useState<string>("")

  //status
  const [status, setStatus] = useState<string>("")
  const [statuses] = useState<string[]>(() => {
    const statuses = localStorage.getItem("status")

    return statuses ? JSON.parse(statuses) : []
  })
  const statusOptions: OptionType[] = [
    { value: "", label: "All" },

    ...statuses.map((status) => {
      return { value: status, label: status }
    }),
  ]

  //tag
  const [tag, setTag] = useState<string>("")
  const [allTags] = useState<string[]>(() => {
    const tags = localStorage.getItem("tags")

    return tags ? JSON.parse(tags) : []
  })
  const tagOptions: OptionType[] = [
    { value: "", label: "All" },

    ...allTags.map((tag) => {
      return { value: tag, label: tag }
    }),
  ]

  const filterTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(searchKey) &&
      (status === "" || task.status === status) &&
      (tag === "" || task.tags.includes(tag)),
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

  const handleSelectStatus = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(event.target.value)
  }
  const handleSelectTag = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setTag(event.target.value)
  }

  return (
    <div style={{ width: "500px" }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <h5>Todo-List</h5>

        <input type='text' name='Search' onChange={handleChangeForm} />

        <label>
          Filter by status :
          <select value={status} onChange={handleSelectStatus}>
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          Filter by tag :
          <select value={tag} onChange={handleSelectTag}>
            {tagOptions.map((option) => (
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
