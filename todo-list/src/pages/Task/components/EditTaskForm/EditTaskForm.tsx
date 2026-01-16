import { useState, type FormEvent } from "react"
import type { ITask } from "../../../../interface"

interface IEditTaskFormProps {
  task: ITask
  index: number
}

interface OptionType {
  value: string
  label: string
}

const EditTaskForm = ({ task, index }: IEditTaskFormProps) => {
  const [editTask, setEditTask] = useState<ITask>({
    title: task.title,
    content: task.content,
    status: task.status,
  })
  const [errorMessage, setErrorMessage] = useState<string>("")
  const [statuses] = useState<string[]>(() => {
    const statuses = localStorage.getItem("status")
    
    return statuses ? JSON.parse(statuses) : []
  })
  const [status, setStatus] = useState<string>(statuses[0])
  const statusOptions: OptionType[] = statuses.map((status) => {
    return { value: status, label: status }
  })

  const updateTask = (task: ITask, index: number) => {
    const taskString = localStorage.getItem("todo-list")
    const todoList: ITask[] = taskString ? JSON.parse(taskString) : []
    const updatedList = todoList.map((currentTask, currentIndex) =>
      currentIndex === index ? task : currentTask
    )

    localStorage.setItem("todo-list", JSON.stringify(updatedList))
  }

  const handleChangeForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
      }

      validateForm(newTask)

      updateTask(newTask, index)

      setEditTask({ title: "", content: "", status: "" })

      window.location.reload()
    } catch (error) {
      console.error(error)

      throw Error
    }
  }

  const handleChangeSelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(event.target.value)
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
          <select value={status} onChange={handleChangeSelect}>
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        {errorMessage && <span style={{ color: "red" }}>{errorMessage}</span>}

        <button type='submit'>Update</button>
      </div>
    </form>
  )
}

export default EditTaskForm
