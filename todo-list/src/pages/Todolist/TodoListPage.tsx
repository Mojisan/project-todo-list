import AddStatusForm from "./components/AddStatusForm/AddStatusForm"
import AddTagForm from "./components/AddTagForm/AddTagForm"
import AddTaskForm from "./components/AddTaskForm/AddTaskForm"
import DisplayTodoList from "./components/DisplayTodoList/DisplayTodoList"

const TodoListPage = () => {
  return (
    <div>
      <AddStatusForm />

      <hr />

      <AddTagForm />

      <hr />

      <AddTaskForm />

      <hr />

      <DisplayTodoList />
    </div>
  )
}

export default TodoListPage
