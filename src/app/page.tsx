"use client"

import {useState} from "react"
import { useRouter } from "next/navigation";
import Router from "next/router";



export default function LoginPage() {
  const [tampilkanPassword, ubahNilaiPassword] = useState(false);
  const router = useRouter()
  return (
    <div className=" relative flex bg-[url('/login/bgL.png')] bg-cover justify-center items-center min-h-screen">
      <div className="absolute inset-0 bg-black/50">  </div>
      <div className="login-form bg-gray-500 items-center justify-center flex-col flex h-60 gap-4 rounded-lg w-fit p-5 z-50">
        <h1 className="text-2xl font-medium text-white "> Silahkan Masukkan akun Anda</h1>
        <input className="bg-blue-100 border-b-blue-600 w-full p-1 text-center rounded-md" type="username" placeholder="Masukkan Username Anda" />
        <input className="bg-blue-100 w-full p-1 text-center rounded-md" type={tampilkanPassword ? "text" : "password"} name="password" id="" placeholder="Masukkan Password Anda"/>
        <label htmlFor="">
          <input type="checkbox" 
          onChange={() => ubahNilaiPassword(!tampilkanPassword)}/>
          
          Lihat Password
        </label>
        <button onClick={() => router.push("/admin/dashboard") 
        } className="bg-gray-700 w-40 h-10 rounded-md text-white">Login</button>
      </div>
  
    </div>
  )
}
