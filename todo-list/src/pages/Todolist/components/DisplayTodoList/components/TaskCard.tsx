import { useNavigate } from "react-router-dom"
import type { ITask } from "../../../../../interface"

interface ITaskCardProps {
  task: ITask
  index: number
}

const TaskCard = ({ task, index }: ITaskCardProps) => {
  const navigate = useNavigate()

  const DeleteTask = (id: number) => {
    const taskString = localStorage.getItem("todo-list")
    const todoList: ITask[] = taskString ? JSON.parse(taskString) : []
    const deletedList = todoList.filter((_, index) => index != id)

    localStorage.setItem("todo-list", JSON.stringify(deletedList))

    window.location.reload()
  }

  const transformedTags = task.tags.join(",") || ""

  return (
    <div className='card'>
      <div onClick={() => navigate(`/${index}`)}>
        <h4>
          <b>Title : </b>

          <b>{task.title}</b>
        </h4>

        <p>Content : {task.content}</p>

        <p>Status : {task.status}</p>

        <p>Tags : {transformedTags}</p>
      </div>

      <button onClick={() => DeleteTask(index)}>Delete</button>

      <hr/>
    </div>
  )
}

export default TaskCard
