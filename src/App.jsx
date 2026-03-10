import { BrowserRouter, Routes, Route } from "react-router-dom"
import AdminLayout from "./layouts/AdminLayout"
import UserLayout from "./layouts/UserLayout"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminLayout />} />
        <Route path="/students" element={<UserLayout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App