import type { ITask } from "../../../../../interface"

interface ITaskCardProps {
  task: ITask
}

const TaskCard = ({ task }: ITaskCardProps) => {
  return (
    <div className='card'>
      <h4>
        <b>Title : </b>
        <b>{task.title}</b>
      </h4>
      <p>Content : {task.content}</p>
    </div>
  )
}

export default TaskCard
