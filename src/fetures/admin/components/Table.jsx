import React from 'react'

const Table = () => {
  return (
      <div className='m-20 border h-68 bg-gray-100'>
                    <div className='flex justify-between mb-6'>
                <input
      type='text'
      placeholder='search...'
      className='border px-4 py-2 rounded-md w-64'
    />
    <button className='bg-blue-600 text-white px-5 py-2 rounded-md shadow'>
      Add Student
    </button>
  </div>
                    <table className='min-w-full  border-2'>
                        <thead >
                            <tr className='hover:bg-gray-200'>
                            <th className='border px-4 py-2'>SN</th>
                            <th className='border px-4 py-2' >NAME</th>
                            <th className='border px-4 py-2'>EMAIL</th>
                            <th className='border px-4 py-2'>CLASS</th>
                            <th className='border px-4 py-2'>PHONE</th>
                            <th className='border px-4 py-2'>Total Fee</th>
                            <th className='border px-4 py-2'>Due Amount</th>
                            <th className='border px-4 py-2'>Paid Amount</th>
                            <th className='border px-4 py-2'>STATUS</th>

                            </tr>
                            
                        </thead>
                        <tbody>
                            <tr className='hover:bg-gray-200'>
                                <td className='border px-4 py-2'>1</td>
                                <td className='border px-4 py-2'>Aryan karki</td>
                                <td className='border px-4 py-2'>example@gmail.com</td>
                                <td className='border px-4 py-2'>10</td>
                                <td className='border px-4 py-2'>9815091815</td>
                                <td className='border px-4 py-2'>50000</td>
                                <td className='border px-4 py-2'>15000</td>
                                <td className='border px-4 py-2'>35000</td>
                                <td className='border px-4 py-2'>pending</td>
                            </tr>

                             
                                <tr className='hover:bg-gray-200'>
                                <td className='border px-4 py-2'>1</td>
                                <td className='border px-4 py-2'>Shristi Rai</td>
                                <td className='border px-4 py-2'>example@gmail.com</td>
                                <td className='border px-4 py-2'>10</td>
                                <td className='border px-4 py-2'>9816014769</td>
                                <td className='border px-4 py-2'>50000</td>
                                <td className='border px-4 py-2'>15000</td>
                                <td className='border px-4 py-2'>35000</td>
                                <td className='border px-4 py-2'>pending</td>
                            </tr>

                            
                               <tr className='hover:bg-gray-200'>
                                <td className='border px-4 py-2'>1</td>
                                <td className='border px-4 py-2'>Alpash vai</td>
                                <td className='border px-4 py-2'>example@gmail.com</td>
                                <td className='border px-4 py-2'>10</td>
                                <td className='border px-4 py-2'>9815993593</td>
                                <td className='border px-4 py-2'>50000</td>
                                <td className='border px-4 py-2'>15000</td>
                                <td className='border px-4 py-2'>35000</td>
                                <td className='border px-4 py-2'>pending</td>
                            </tr>

                                <tr className='hover:bg-gray-200'>
                                <td className='border px-4 py-2'>1</td>
                                <td className='border px-4 py-2'>Abhi</td>
                                <td className='border px-4 py-2'>example@gmail.com</td>
                                <td className='border px-4 py-2'>10</td>
                                <td className='border px-4 py-2'>9815993593</td>
                                <td className='border px-4 py-2'>50000</td>
                                <td className='border px-4 py-2'>15000</td>
                                <td className='border px-4 py-2'>35000</td>
                                <td className='border px-4 py-2'>pending</td>
                            </tr>

                            

                             
                        </tbody>
                    </table>
                </div>
  )
}

export default Table