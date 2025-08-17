import React, { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../axiosConfig'



const Signup = () => {
  const firstName = useRef<HTMLInputElement>(null)
  const lastName = useRef<HTMLInputElement>(null)
  const username = useRef<HTMLInputElement>(null)
  const password = useRef<HTMLInputElement>(null)

  const nav = useNavigate();

  const handleOnclick = async ()=>{
    try {
      const fName = firstName.current?.value;
      const lName = lastName.current?.value;
      const uName = username.current?.value;
      const pword = password.current?.value;
  
      const res = await api.post("/user/signup", {
        firstName: fName,
        lastName: lName,
        username: uName,
        password: pword,
      });
  
      if (res.status === 200) {
        nav("/dashboard");
      }
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Signup failed, please try again");
    }
  }

  const inputTypes = 'text-md '
  const inputBoxTypes = 'w-full p-2 border-2 rounded-md border-slate-200'
  return (
    <div className='flex h-screen w-screen bg-slate-200 justify-center items-center'>
      <div className='bg-white h-[72%] w-[40%] rounded-lg items-center shadow-md p-2 flex flex-col gap-2'>
        <h1 className='text-2xl font-bold'>Sign Up</h1>
        <p>Enter your information to Signup</p>
        <div className='flex flex-col w-full p-2 gap-3'>
        <span>
          <h2 className={inputTypes}>First Name</h2>
          <input className={inputBoxTypes} placeholder='eg. Sakthi' ref={firstName}/>
        </span>
        <span>
          <h2 className={inputTypes}>last Name</h2>
          <input className={inputBoxTypes} placeholder='eg. Sakthi' ref={lastName}/>
        </span>
        <span>
          <h2 className={inputTypes}>Username</h2>
          <input className={inputBoxTypes} placeholder='eg. Sakthi' ref={username}/>
        </span>
        <span>
          <h2 className={inputTypes}>Password</h2>
          <input className={inputBoxTypes} type="password" placeholder='eg. Sakthi' ref={password}/>
        </span>
        </div>
        <button className='bg-red-400 p-4 w-[45%] md:h-[14%] h-[8%] rounded-lg hover:bg-red-200 hover:text-white font-semibold text-md text-center' onClick={()=>{handleOnclick()}}>Submit</button>
        <Link to="/signin" className='font-bold hover:font-semibold hover:text-blue-400'>Aldready a member ? LogIn</Link>
      </div>

     

     
    </div>
  )
}

export default Signup