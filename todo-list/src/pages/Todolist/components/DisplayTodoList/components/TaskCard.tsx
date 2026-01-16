import { useNavigate } from "react-router-dom"
import type { ITask } from "../../../../../interface"

interface ITaskCardProps {
  task: ITask
  index: number
}

const TaskCard = ({ task, index }: ITaskCardProps) => {
  const navigate = useNavigate()

  return (
    <div className='card' onClick={() => navigate(`/${index}`)}>
      <h4>
        <b>Title : </b>
        <b>{task.title}</b>
      </h4>
      <p>Content : {task.content}</p>
    </div>
  )
}

export default TaskCard
