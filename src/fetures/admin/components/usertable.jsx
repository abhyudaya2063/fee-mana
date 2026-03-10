import React from 'react'
import { Pencil, Trash } from 'lucide-react'

const UserTable = () => {
  return (
    <div>{/* Table Section */}
        <div className='mx-8 mb-6 bg-white rounded-xl shadow p-6 flex-1 overflow-auto'>

          {/* Search + Add */}
          <div className='flex justify-between mb-6'>
            <input
              type='text'
              placeholder='Search student...'
              className='border px-4 py-2 rounded-lg w-72 focus:outline-none focus:ring-2 focus:ring-blue-400'
            />
            <button className='bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow'>
              + Add Student
            </button>
          </div>

          {/* Table */}
          <table className='min-w-full border'>
            <thead className='bg-gray-200'>
              <tr>
                {['SN','NAME','EMAIL','CLASS','PHONE','Total Fee','Due Amount','Paid Amount','STATUS','ACTION'].map((h, i) => (
                  <th key={i} className='border px-4 py-2 text-left'>{h}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {[
                {id:1,name:'Shakira',email:'example@gmail.com',cls:10,phone:'9815091815',total:50000,due:15000,paid:35000,status:'Pending'},
                {id:2,name:'Madonna',email:'example@gmail.com',cls:10,phone:'9816014769',total:50000,due:15000,paid:35000,status:'Pending'},
                {id:3,name:'Marilyn Monroe',email:'example@gmail.com',cls:10,phone:'9815993593',total:50000,due:15000,paid:35000,status:'Pending'},
                {id:4,name:'Cardi B',email:'example@gmail.com',cls:10,phone:'9815993593',total:50000,due:15000,paid:35000,status:'Pending'}
              ].map((student) => (
                <tr key={student.id} className='hover:bg-gray-100'>
                  <td className='border px-4 py-2'>{student.id}</td>
                  <td className='border px-4 py-2'>{student.name}</td>
                  <td className='border px-4 py-2'>{student.email}</td>
                  <td className='border px-4 py-2'>{student.cls}</td>
                  <td className='border px-4 py-2'>{student.phone}</td>
                  <td className='border px-4 py-2'>{student.total}</td>
                  <td className='border px-4 py-2 text-red-500'>{student.due}</td>
                  <td className='border px-4 py-2 text-green-600'>{student.paid}</td>
                  <td className={`border px-4 py-2 font-semibold ${student.status === 'Pending' ? 'text-red-500' : 'text-green-600'}`}>
                    {student.status}
                  </td>
                  <td className='border px-4 py-2'>
                    <div className='flex gap-3 justify-center'>
                      <button className='text-red-500 hover:text-red-700 cursor-pointer'><Trash size={20} /></button>
                      <button className='text-blue-500 hover:text-blue-700 cursor-pointer'><Pencil size={20} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-700 font-medium">
              Prev
            </button>

            {[1,2,3,4].map((p) => (
              <button
                key={p}
                className={`px-3 py-1 rounded-lg font-medium ${p === 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
              >
                {p}
              </button>
            ))}

            <button className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-700 font-medium">
              Next
            </button>
          </div>

        </div></div>
  )
}

export default UserTable