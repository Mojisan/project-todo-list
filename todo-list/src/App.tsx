import { BrowserRouter, Route, Routes } from "react-router-dom"
import "./App.css"
import TodoListPage from "./pages/Todolist/TodoListPage"
import TaskPage from "./pages/Task/TaskPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<TodoListPage />} />

        <Route path='/:title' element={<TaskPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
