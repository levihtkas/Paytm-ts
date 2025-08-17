import React, { useEffect, useState } from 'react'
import UserCard from '../util/UserCard';
import api from '../axiosConfig';

const Dashboard = () => {
  interface UserI {
    firstName?:string,
    lastName?:string,
    _id?:number,
    message?:string
  }
  const [users,setUsers] = useState<UserI[]>([]);
  const [query,setQuery] = useState("");
  interface userI{
    uarray: [] 
  }
  useEffect(()=>{
    if(!query){
      setUsers([]);
      return
    }
    const delayDebounce = setTimeout(async ()=>{
      const res = await api.get<userI>(`/user?filter=${query}`)
      setUsers(res.data.uarray)
    },1000)

    return ()=>clearTimeout(delayDebounce)

  },[query])
  return (
    <div className='bg-slate-200 h-screen'>
      <div className=' flex justify-between '>
        <div className='p-4 text-3xl font-bold'>
        Payments App
        </div>
      
      <div className='p-4 text-xl font-semibold'>
        Hello,User 

      </div>

      </div>
      <div className='flex flex-col'>
        <div className='font-semibold p-4 text-xl'>User</div>
        <input placeholder='Search Users...' onChange={(e)=>{setQuery(e.target.value)}} className='p-4 m-2 w-full border-1'/>

      </div>
      <div>
      <ul>
        {Array.isArray(users) ? (
          users.map((user) => (
            <li key={user._id}>{user.firstName} {user.lastName}</li>
          ))
        ) : (
          <li>{"no results found"}</li>
        )}
      </ul>
      </div>
      
    </div>
  )
}

export default Dashboard