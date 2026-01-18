import { useState, type FormEvent } from "react"
import type { ITask, OptionType } from "../../../../interface"

const AddTaskForm = () => {
  const [task, setTask] = useState<ITask>({
    title: "",
    content: "",
    status: "",
    tags: [],
  })
  const [errorMessage, setErrorMessage] = useState<string>("")

  //status
  const [statuses] = useState<string[]>(() => {
    const statuses = localStorage.getItem("status")

    return statuses ? JSON.parse(statuses) : []
  })
  const [status, setStatus] = useState<string>(statuses[0])
  const statusOptions: OptionType[] = statuses.map((status) => {
    return { value: status, label: status }
  })

  //tag
  const [allTags] = useState<string[]>(() => {
    const tags = localStorage.getItem("tags")

    return tags ? JSON.parse(tags) : []
  })
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const tagsOptions: OptionType[] = allTags.map((tag) => {
    return { value: tag, label: tag }
  })

  const AddTaskToTodoList = (task: ITask) => {
    const taskString = localStorage.getItem("todo-list")
    const todoList: ITask[] = taskString ? JSON.parse(taskString) : []

    todoList.push(task)

    localStorage.setItem("todo-list", JSON.stringify(todoList))
  }

  const handleChangeForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target

    setTask({ ...task, [name]: value })
  }

  const validateForm = (task: ITask) => {
    if (!task.title) {
      setErrorMessage("Title is required")

      throw Error("Title is required")
    } else {
      setErrorMessage("")
    }
  }

  const handleSubmitAddTaskForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      const newTask: ITask = {
        ...task,
        status: status,
        tags: selectedTags,
      }

      validateForm(newTask)

      AddTaskToTodoList(newTask)

      setTask({ title: "", content: "", status: statuses[0], tags: [] })

      window.location.reload()
    } catch (error) {
      console.error(error)

      throw Error
    }
  }

  const handleSelectStatus = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(event.target.value)
  }

  const handleSelectTags = (currentTag: string) => {
    setSelectedTags((prev) =>
      prev.includes(currentTag)
        ? prev.filter((tag) => tag !== currentTag)
        : [...prev, currentTag],
    )
  }

  return (
    <div>
      <form onSubmit={handleSubmitAddTaskForm}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
            gap: "16px",
          }}
        >
          <label>
            Title:
            <input
              type='text'
              name='title'
              value={task.title}
              onChange={handleChangeForm}
            />
          </label>

          <label>
            Content:
            <input
              type='text'
              name='content'
              value={task.content}
              onChange={handleChangeForm}
            />
          </label>

          <label>
            Status:
            <select value={status} onChange={handleSelectStatus}>
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label>Tags:</label>
          <div>
            {tagsOptions.map((option) => (
              <label key={option.value} style={{ display: "block" }}>
                <input
                  type='checkbox'
                  value={option.value}
                  checked={selectedTags.includes(option.value)}
                  onChange={() => handleSelectTags(option.value)}
                />
                {option.label}
              </label>
            ))}
          </div>

          {errorMessage && <span style={{ color: "red" }}>{errorMessage}</span>}

          <button type='submit'>Add</button>
        </div>
      </form>
    </div>
  )
}

export default AddTaskForm
