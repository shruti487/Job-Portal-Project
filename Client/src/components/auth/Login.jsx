import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading, setUser } from '@/redux/authSlice'
import { BriefcaseBusiness, Loader2, LogIn, ShieldCheck, Sparkles } from 'lucide-react'

const Login = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { loading, user } = useSelector(store => store.auth)

  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  })

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  }



  const submitHandler = async (e) => {
    e.preventDefault()
    try {
      dispatch(setLoading(true));
      const response = await axios.post(`${USER_API_END_POINT}/login`, input, {
        headers: {
          "Content-Type": "application/json"
        },
        withCredentials: true,
      });
      if (response.data.success) {
        dispatch(setUser(response.data.user));
        navigate("/");
        toast.success(response.data.message);
      }

    } catch (error) {
      console.log(error.message);
      toast.error(error.response.data.message)
    } finally {
      dispatch(setLoading(false));
    }
  }

  useEffect(() => {
    if (user) {
      navigate('/')
    }
  }, [])




  return (
    <div className='app-shell'>
      <Navbar />
      <main className='flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-8 sm:px-[5%] lg:px-[10%]'>
        <div className='grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] shadow-2xl shadow-black/30 backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr]'>
          <section className='hidden flex-col justify-between bg-gradient-to-br from-sky-500/15 via-fuchsia-500/10 to-red-500/15 p-8 lg:flex'>
            <div>
              <span className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm text-sky-100'>
                <Sparkles className='size-4' /> Welcome back
              </span>
              <h1 className='mt-8 text-4xl font-black leading-tight text-white'>Continue your search with smarter job matches.</h1>
              <p className='mt-4 text-sm leading-6 text-slate-300'>Sign in to manage applications, explore saved jobs, and keep your recruiter or student dashboard ready.</p>
            </div>
            <div className='grid gap-3 text-sm text-slate-300'>
              <div className='flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-4'>
                <BriefcaseBusiness className='size-5 text-pink-300' />
                Browse updated openings in one place
              </div>
              <div className='flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-4'>
                <ShieldCheck className='size-5 text-sky-300' />
                Secure login for students and recruiters
              </div>
            </div>
          </section>

          <form onSubmit={submitHandler} className='p-5 sm:p-8 lg:p-10'>
            <div className='mb-8'>
              <p className='text-sm font-semibold uppercase tracking-[0.25em] text-pink-300'>Login</p>
              <h2 className='mt-2 text-3xl font-black text-white sm:text-4xl'>Welcome back</h2>
              <p className='mt-2 text-sm text-slate-400'>Use your account details to access your dashboard.</p>
            </div>

          <div className='my-4'>
            <Label className='text-slate-200'>Email</Label>
            <Input
              type="email"
              value={input.email}
              name="email"
              onChange={changeEventHandler}
              placeholder="john.doe@gmail.com"
              className="mt-2 h-11 border-white/10 bg-black/25 text-white placeholder:text-slate-500"
            />
          </div>

          <div className='my-4'>
            <Label className='text-slate-200'>Password</Label>
            <Input
              type="password"
              value={input.password}
              name="password"
              onChange={changeEventHandler}
              placeholder="12345678"
              className="mt-2 h-11 border-white/10 bg-black/25 text-white placeholder:text-slate-500"
            />
          </div>

          <div className='my-5'>
            <Label className='text-slate-200'>I am a</Label>
            <RadioGroup className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${input.role === "student" ? "border-sky-300/60 bg-sky-500/10 text-white" : "border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.07]"}`}>
                <Input
                  type="radio"
                  name="role"
                  value="student"
                  checked={input.role === "student"}
                  onChange={changeEventHandler}
                  className="size-4 cursor-pointer"
                />
                <span className='font-medium'>Student</span>
              </label>
              <label className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${input.role === "recruiter" ? "border-pink-300/60 bg-pink-500/10 text-white" : "border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.07]"}`}>
                <Input
                  type="radio"
                  name="role"
                  value="recruiter"
                  checked={input.role === "recruiter"}
                  onChange={changeEventHandler}
                  className="size-4 cursor-pointer"
                />
                <span className='font-medium'>Recruiter</span>
              </label>
            </RadioGroup>
          </div>
          {
            loading ? <Button className="my-4 h-11 w-full bg-gradient-to-r from-sky-500 via-fuchsia-500 to-red-500 text-white"><Loader2 className='mr-2 h-4 w-4 animate-spin ' /> Please wait</Button>
              :
              <Button type="submit" className="my-4 h-11 w-full bg-gradient-to-r from-sky-500 via-fuchsia-500 to-red-500 text-white shadow-lg shadow-fuchsia-950/30 hover:opacity-90"><LogIn className='size-4' /> Login</Button>
          }

          <span className='block text-center text-sm text-slate-400'>Don't have an account? <Link to="/signup" className='font-semibold text-sky-300 hover:text-pink-300'>Signup</Link></span>
          </form>
        </div>
      </main>
    </div>
  )
}

export default Login
