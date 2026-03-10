import React from 'react';
import DuesForms from '../fetures/user/components/DuesForms';

const Userlayout = () => {
  const paymentDetails = [
    { type: 'Tuition (Sem 1)', total: 50000, paid: 40000, due: 10000, dis: 20 },
    { type: 'Lab Fees', total: 90000, paid: 80000, due: 10000 },
    { type: 'Library Fund', total: 75000, paid: 50000, due: 25000 },
    { type: 'Sports Fees', total: 85000, paid: 50000, due: 35000 },
  ];

  return (
    <div>
    <div className="flex min-h-screen bg-[#FDF7E7] p-8 font-sans text-gray-800">
      {/* Sidebar */}
      <div className="w-64 bg-[#00C9B7] rounded-3xl overflow-hidden flex flex-col items-center py-8 shadow-lg">
        <div className="w-full bg-[#E91E63] h-24 -mt-8 mb-8 flex justify-center items-end pb-4">
           <div className="bg-white rounded-full p-2 h-12 w-12 flex items-center justify-center">
              <div className="border-2 border-black rounded-full w-8 h-8 flex flex-col items-center justify-center">
                <div className="w-2 h-2 bg-black rounded-full mb-0.5"></div>
                <div className="w-4 h-2 border-t-2 border-black rounded-t-full"></div>
              </div>
           </div>
        </div>
        
        <img 
          src="https://api.dicebear.com/7.x/adventurer/svg?seed=Peach" 
          alt="Profile" 
          className="w-32 h-32 rounded-2xl bg-[#FFE5B4] border-4 border-white mb-6"
        />
        
        <div className="text-left w-full px-6 space-y-4 text-cyan-900">
          <p><span className="font-semibold">Name:</span> Kalu</p>
          <p className="break-all"><span className="font-semibold">Email:</span> kalu@gmail.com </p>
          <p><span className="font-semibold">Class:</span> 10</p>
        </div>

        <div className="mt-auto mb-4 bg-[#C2F3E1] text-[#2D6A4F] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          Status: Enrolled
        </div>
      </div>

      
      <div className="flex-1 ml-8 bg-[#D0E7FF] rounded-3xl p-8 shadow-sm">
        <h1 className="text-center text-2xl font-semibold mb-6">Student profile</h1>

        
        <div className="bg-gradient-to-r from-[#A5F3FC] to-[#99F6E4] rounded-2xl p-6 flex justify-between items-center mb-8 shadow-sm">
          <div className="space-y-1">
            <p className="text-gray-600 text-sm">Total Due</p>
            <p className="text-2xl font-bold bg-gray-200 px-3 py-1 rounded-md inline-block">80,000</p>
          </div>
          <div className="space-y-1 text-center">
            <p className="text-gray-600 text-sm">Total Paid</p>
            <p className="text-2xl font-semibold">220,000</p>
          </div>
          <div className="space-y-1 text-center">
            <p className="text-gray-600 text-sm">Next Due Date</p>
            <p className="text-xl font-medium">October 15, 2024</p>
          </div>
          <button className="bg-[#D9A036] text-white px-8 py-3 rounded-full font-bold shadow-md hover:bg-[#c48d2b] transition-colors">
            Pay Total Due
          </button>
        </div>

        {/* Payment Detail Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Payment Detail Cards</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-600 border-b">
                <th className="pb-3 font-medium">Fee Detail</th>
                <th className="pb-3 font-medium text-center">Total Amount 💰</th>
                <th className="pb-3 font-medium text-center">Paid</th>
                <th className="pb-3 font-medium text-center">Due</th>
                <th className="pb-3 font-medium text-center flex items-center justify-center gap-1">
                  <input type="checkbox" checked readOnly className="accent-cyan-600" /> Status
                </th>
               
               
              </tr>
               
            </thead>
           
            <tbody className="divide-y divide-gray-100">
              {paymentDetails.map((item, index) => (
                <tr key={index} className="group hover:bg-gray-50 transition-colors">
                  <td className="py-4">{item.type}</td>
                  <td className="py-4 text-center">{item.total}</td>
                  <td className="py-4 text-center">{item.paid}</td>
                  <td className="py-4 text-center">
                    <span className="bg-[#FFF9C4] px-3 py-1 rounded-md font-medium">{item.due}</span>
                  </td>
                  <td className="py-4 text-center">
                    <span className="bg-[#FFE5B4] text-[#8B4513] px-4 py-1 rounded-full text-sm font-semibold">Partial</span>
                  </td>
                  <td className="py-4 text-center">
                  
                   
                    
              </td>
                   
                  
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <DuesForms/>
    </div>
    </div>
  );
};

export default Userlayout;