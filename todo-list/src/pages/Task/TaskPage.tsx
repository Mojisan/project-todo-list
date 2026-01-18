import { useNavigate, useParams } from "react-router-dom"
import type { ITask } from "../../interface"
import { useState } from "react"
import EditTaskForm from "./components/EditTaskForm/EditTaskForm"

const TaskPage = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const taskId = Number(id)

  const taskString = localStorage.getItem("todo-list")
  const todoList: ITask[] = taskString ? JSON.parse(taskString) : []
  const [task] = useState<ITask | null>(todoList.at(taskId) ?? null)
  const [openEditForm, setOpenEditForm] = useState<boolean>(false)

  const DeleteTask = (id: number) => {
    const taskString = localStorage.getItem("todo-list")
    const todoList: ITask[] = taskString ? JSON.parse(taskString) : []
    const deletedList = todoList.filter((_, index) => index != id)

    localStorage.setItem("todo-list", JSON.stringify(deletedList))
    navigate("/")
  }

  if (!task) {
    return (
      <div className='card'>
        <h4>Task not found</h4>
      </div>
    )
  }

  const transformedTags = task.tags.join(",") || ""

  return (
    <div className='card'>
      <h4>
        <b>Title : </b>

        <b>{task.title}</b>
      </h4>

      <p>Content : {task.content}</p>

      <p>Status : {task.status}</p>

      <p>Tags : {transformedTags}</p>

      <button onClick={() => setOpenEditForm(!openEditForm)}>Edit</button>

      <button onClick={() => DeleteTask(taskId)}>Delete</button>

      {openEditForm && <EditTaskForm task={task} index={taskId} />}
    </div>
  )
}

export default TaskPage
