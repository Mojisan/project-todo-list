import { useParams } from "react-router-dom"
import type { ITask } from "../../interface"
import { useState } from "react"

const TaskPage = () => {
  const { title } = useParams()

  const taskString = localStorage.getItem("todo-list")
  const todoList: ITask[] = taskString ? JSON.parse(taskString) : []
  const [task] = useState<ITask | null>(
    todoList.find((task) => task.title == title) ?? null
  )

  if (!task) {
    return (
      <div className='card'>
        <h4>Task not found</h4>
      </div>
    )
  }

  console.log(task)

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

export default TaskPage
