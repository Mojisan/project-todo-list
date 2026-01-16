import { BrowserRouter, Route, Routes } from "react-router-dom"
import "./App.css"
import TodoListPage from "./pages/Todolist/TodolistPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<TodoListPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
