import { useState } from "react"
import { useAuth } from "../context/AuthContext.jsx"

export default function Login() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const { login } = useAuth()

  const handleSubmit = (e) => {
    e.preventDefault()
    login(username, password)
  }


  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-sm mx-auto mt-10">
        <h2 className="text-2xl font-bold text-center">LOGIN PAGE</h2>
        <label className="font-semibold" htmlFor="username">Username:</label>
  <input value={username} onChange={(e) => setUsername(e.target.value)} className="border-2 border-pink-200 rounded-full p-3 focus:border-pink-400 outline-none transition-all duration-200" type="text" id="username" />
        <label className="font-semibold" htmlFor="password">Password:</label>
  <input value={password} onChange={(e) => setPassword(e.target.value)} className="border-2 border-pink-200 rounded-full p-3 focus:border-pink-400 outline-none transition-all duration-200" type="password" id="password" />
  <button className="bg-green-200 text-[#8E4585] rounded-full p-3 font-semibold shadow hover:bg-green-300 transition-colors duration-200 w-full" type="submit">Login</button>
      </form>
    </div>
  )
}