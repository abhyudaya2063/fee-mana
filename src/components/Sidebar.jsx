import { Link } from "react-router-dom"

const Sidebar = () => {
  return (
    <div className="w-[20%] bg-gray-800 text-white p-6 space-y-6">
      <h1 className="text-xl font-bold">Admin Panel</h1>

      <nav className="flex flex-col gap-4">
        <Link
          to="/"
          className="hover:bg-gray-700 p-2 rounded"
        >
          Dashboard
        </Link>

        <Link
          to="/students"
          className="hover:bg-gray-700 p-2 rounded"
        >
          Student Managed
        </Link>
      </nav>
    </div>
  )
}

export default Sidebar