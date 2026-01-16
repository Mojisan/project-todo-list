import { useParams } from "react-router-dom"
import type { ITask } from "../../interface"
import { useState } from "react"
import EditTaskForm from "./components/EditTaskForm/EditTaskForm"

const TaskPage = () => {
  const { id } = useParams()
  const taskId = Number(id)

  const taskString = localStorage.getItem("todo-list")
  const todoList: ITask[] = taskString ? JSON.parse(taskString) : []
  const [task] = useState<ITask | null>(todoList.at(taskId) ?? null)
  const [openEditForm, setOpenEditForm] = useState<boolean>(false)

  if (!task) {
    return (
      <div className='card'>
        <h4>Task not found</h4>
      </div>
    )
  }

  return (
    <div className='card'>
      <h4>
        <b>Title : </b>
        <b>{task.title}</b>
      </h4>
      <p>Content : {task.content}</p>

      <button onClick={() => setOpenEditForm(!openEditForm)}>Edit</button>

      {openEditForm && <EditTaskForm task={task} index={taskId} />}
    </div>
  )
}

export default TaskPage
