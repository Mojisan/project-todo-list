import { useState, type FormEvent } from "react"
import type { ITask, OptionType } from "../../../../interface"

interface IEditTaskFormProps {
  task: ITask
  index: number
}

const EditTaskForm = ({ task, index }: IEditTaskFormProps) => {
  const [editTask, setEditTask] = useState<ITask>({
    title: task.title,
    content: task.content,
    status: task.status,
    tags: task.tags,
  })
  const [errorMessage, setErrorMessage] = useState<string>("")

  //status
  const [statuses] = useState<string[]>(() => {
    const statuses = localStorage.getItem("status")

    return statuses ? JSON.parse(statuses) : []
  })
  const [status, setStatus] = useState<string>(editTask.status)
  const statusOptions: OptionType[] = statuses.map((status) => {
    return { value: status, label: status }
  })

  //tag
  const [allTags] = useState<string[]>(() => {
    const tags = localStorage.getItem("tags")

    return tags ? JSON.parse(tags) : []
  })
  const [selectedTags, setSelectedTags] = useState<string[]>(
    editTask.tags || [],
  )
  const tagsOptions: OptionType[] = allTags.map((tag) => {
    return { value: tag, label: tag }
  })

  const updateTask = (task: ITask, index: number) => {
    const taskString = localStorage.getItem("todo-list")
    const todoList: ITask[] = taskString ? JSON.parse(taskString) : []
    const updatedList = todoList.map((currentTask, currentIndex) =>
      currentIndex === index ? task : currentTask,
    )

    localStorage.setItem("todo-list", JSON.stringify(updatedList))
  }

  const handleChangeForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target

    setEditTask({ ...editTask, [name]: value })
  }

  const validateForm = (task: ITask) => {
    if (!task.title) {
      setErrorMessage("Title is required")

      throw Error("Title is required")
    } else {
      setErrorMessage("")
    }
  }

  const handleSubmitEditTaskForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      const newTask: ITask = {
        ...editTask,
        status: status,
        tags: selectedTags,
      }

      validateForm(newTask)

      updateTask(newTask, index)

      setEditTask({ title: "", content: "", status: "", tags: [] })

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
    <form onSubmit={handleSubmitEditTaskForm}>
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
            value={editTask.title}
            onChange={handleChangeForm}
          />
        </label>

        <label>
          Content:
          <input
            type='text'
            name='content'
            value={editTask.content}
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

        <button type='submit'>Update</button>
      </div>
    </form>
  )
}

export default EditTaskForm
