import {  Wallet } from 'lucide-react'
import React from 'react'

const Card = ({icon:Icon,title,amount,color}) => {
  return (
  
    <div className={`border h-40 w-70 ${color}  mt-10 rounded-lg`} >
                        <Icon className="size-8 rounded-3xl animate-pulse "/>
                        <p>{title}</p>
                        <p className='Font-bold text-3xl'>{amount}</p>
                    </div>
  )
}


export default Card