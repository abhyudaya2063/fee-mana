import { cardData } from '../data'



import { Pencil, Trash } from 'lucide-react'
import { useState } from 'react'
import Adminnav from '../fetures/admin/components/Adminnav'
import Sidebar from '../fetures/admin/components/Sidebar'
import Table from '../fetures/admin/components/Table'
import Card from '../fetures/admin/components/Card'


const AdminLayout = () => {
    const[showDash,setShowDash]=useState(true)
    return (
        <div className='h-screen w-screen bg-white flex'>
            <Sidebar setShowDash={setShowDash}/>

            <div className='w-[80%] bg-white'>
                <Adminnav/>

                {
                    showDash ?  <div className='flex h-60 justify-around'>
                    {/* <div className='border h-40 w-70 bg-linear-to-r from-blue-500 to-blue-300 mt-10 rounded-lg'>
                        <CircleUser/>
                        <p>Total Students</p>
                        <p className='Font-bold text-3xl'>1240</p>
                    </div>
                    
                    <div className='border h-40 w-70 bg-linear-to-r from-yellow-500 to-yellow-300 mt-10 rounded-lg'>
                       <IndianRupee/>
                        <p>Total Revenue</p>
                        <p className='Font-bold text-3xl'>1,00,000</p>
                    </div> */}
                   
                    {
                        cardData.map((data,index)=>{
                            return(
                             < Card {...data} key={index}/>)
                        })
                    }
                    {

                    }
                </div> :""
                }
                
               
                <Table/>
               
              
            </div>
        </div>
        
    )
}

export default AdminLayout