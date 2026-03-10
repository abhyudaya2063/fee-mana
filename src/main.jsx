import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import "./index.css"
import Profile from "./profile/profile"
import AdminLayout from "./layouts/AdminLayout"
import UserTable from "./fetures/admin/components/usertable"
import Userlayout from "./layouts/UserLayout"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <Profile />
    <AdminLayout />
    <Userlayout />
  </React.StrictMode>
)