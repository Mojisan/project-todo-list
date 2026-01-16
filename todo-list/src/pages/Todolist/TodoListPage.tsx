import AddTaskForm from "./components/AddTaskForm/AddTaskForm"
import DisplayTodoList from "./components/DisplayTodoList/DisplayTodoList"

const TodoListPage = () => {
  return (
    <div>
      <AddTaskForm />

      <DisplayTodoList />
    </div>
  )
}

export default TodoListPage
