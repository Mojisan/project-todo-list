import AddStatusForm from "./components/AddStatusForm/AddStatusForm"
import AddTaskForm from "./components/AddTaskForm/AddTaskForm"
import DisplayTodoList from "./components/DisplayTodoList/DisplayTodoList"

const TodoListPage = () => {
  return (
    <div>
      <AddStatusForm />

      <AddTaskForm />

      <DisplayTodoList />
    </div>
  )
}

export default TodoListPage
