import React, { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../axiosConfig'

type SigninResponse = {
  message?:string
  token: string
}

const Signin = () => {

  const uname = useRef<HTMLInputElement>(null)
  const pword = useRef<HTMLInputElement>(null)
  const nav = useNavigate()
  const handleSubmit = async()=>{
    try{
      const res = await api.post<SigninResponse>("/user/signin",{
        username:uname.current?.value,
        password:pword.current?.value
      })

      if(res.status==200){
        localStorage.setItem("token",res.data!.token)
        nav("/dashboard")
      } else {
        alert("Not signed in")
      }

    } catch(err:any){
      alert(err.response?.data?.message || "Signin failed, please try again");
    }
  }

  const inputTypes = 'text-md '
  const inputBoxTypes = 'w-full p-2 border-2 rounded-md border-slate-200'
  return (
    <div className='flex h-screen w-screen bg-slate-200 justify-center items-center'>
      <div className='bg-white h-[50%] w-[35%] rounded-lg items-center shadow-md p-2 flex flex-col gap-2'>
        <h1 className='text-2xl font-bold'>Sign In</h1>
        <p>Enter your information to Signin</p>
        <div className='flex flex-col w-full p-2 gap-2'>
        <span>
          <h2 className={inputTypes}>Username</h2>
          <input className={inputBoxTypes} placeholder='eg. Sakthi' ref={uname}/>
        </span>
        <span>
          <h2 className={inputTypes}>Password</h2>
          <input className={inputBoxTypes} type="password" placeholder='eg. Sakthi' ref={pword}/>
        </span>
        </div>
        <button className='bg-red-400 p-2 w-[45%] md:h-[15%] h-[8%] rounded-lg hover:bg-red-200 hover:text-white font-semibold text-md text-center' onClick={handleSubmit}
        >Submit</button>
        <Link to="/signup" className='font-bold hover:font-semibold hover:text-blue-400'>Aldready a member ? Sign up</Link>
      </div>

     

     
    </div>
  )
}

export default Signin