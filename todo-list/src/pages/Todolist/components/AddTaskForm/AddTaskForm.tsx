import { useState, type FormEvent } from "react"
import type { ITask } from "../../../../interface"

const AddTaskForm = () => {
  const [task, setTask] = useState<ITask>({ title: "", content: "" })
  const [errorMessage, setErrorMessage] = useState<string>("")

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
      validateForm(task)

      AddTaskToTodoList(task)

      setTask({ title: "", content: "" })

      window.location.reload()
    } catch (error) {
      console.error(error)

      throw Error
    }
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

          {errorMessage && <span style={{ color: "red" }}>{errorMessage}</span>}

          <button type='submit'>Add</button>
        </div>
      </form>
    </div>
  )
}

export default AddTaskForm
