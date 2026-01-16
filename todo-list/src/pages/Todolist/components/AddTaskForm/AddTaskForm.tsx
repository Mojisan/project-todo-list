import { useState, type FormEvent } from "react"
import type { ITask } from "../../../../interface"

interface OptionType {
  value: string
  label: string
}

const AddTaskForm = () => {
  const [task, setTask] = useState<ITask>({
    title: "",
    content: "",
    status: "",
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

  const AddTaskToTodoList = (task: ITask) => {
    const taskString = localStorage.getItem("todo-list")
    const todoList: ITask[] = taskString ? JSON.parse(taskString) : []

    todoList.push(task)

    localStorage.setItem("todo-list", JSON.stringify(todoList))
  }

  const handleChangeForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
      }

      validateForm(newTask)

      AddTaskToTodoList(newTask)

      setTask({ title: "", content: "", status: statuses[0] })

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
            <select value={status} onChange={handleChangeSelect}>
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          {errorMessage && <span style={{ color: "red" }}>{errorMessage}</span>}

          <button type='submit'>Add</button>
        </div>
      </form>
    </div>
  )
}

export default AddTaskForm
