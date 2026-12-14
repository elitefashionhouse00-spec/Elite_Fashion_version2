import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { toast, ToastContainer } from 'react-toastify';
import { Oval } from 'react-loader-spinner';
import { useDispatch } from 'react-redux';
import { userinfo } from '../Protocol';


function Login() {


    const auth = getAuth();
    let [email, setEmail] = useState('')
    let [password, setPassword] = useState('')
    const navegate = useNavigate()
    let [loader, setLoader] = useState(false)
    let dispatch = useDispatch()







    let login = () => {
        setLoader(true)
        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                setLoader(false)
                // ...
                if (user.emailVerified) {
                    toast.success("Login Successful")
                    setTimeout(() => {
                        navegate("/")
                    }, 1000);
                    let local = localStorage.setItem("user", JSON.stringify(user.email))
                    dispatch(userinfo(user.email))
                } else {
                    toast.error("Verify your Email")
                }

            })
            .catch((error) => {
                setLoader(false)
                const errorCode = error.code;
                const errorMessage = error.message;
                toast.error("invalid Password or Email")
            });

    }





    return (
        <>
            <div className='min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-indigo-50 via-white to-sky-50'>
                <div className='w-full max-w-md flex flex-col items-center gap-y-4 bg-white border border-slate-200 rounded-3xl shadow-xl shadow-indigo-100 p-8 sm:p-10'>
                    <h1 className='font-[inter] font-bold text-3xl text-center text-slate-900 mb-2'>Login</h1>
                    <div className='w-full'>
                        <label htmlFor="email" className='block mb-1.5 text-sm font-medium text-slate-700'>Email:</label>
                        <input type="email" name="" id="email" placeholder='Enter Your Email' className='w-full py-3 px-4 rounded-xl bg-slate-50 text-slate-900 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-100 border border-slate-200! focus:border-indigo-500!' onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className='w-full'>
                        <label htmlFor="password" className='block mb-1.5 text-sm font-medium text-slate-700'>Password:</label>
                        <input type="password" name="" id="password" placeholder='Enter Your Password' className='w-full py-3 px-4 rounded-xl bg-slate-50 text-slate-900 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-100 border border-slate-200! focus:border-indigo-500!' onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    {
                        loader
                            ? <div className='mx-auto my-1.5'>
                                <Oval
                                    visible={true}
                                    height="40"
                                    width="40"
                                    color="#4f46e5"
                                    ariaLabel="oval-loading"
                                    wrapperStyle={{}}
                                    wrapperClass=""
                                />
                            </div>
                            : ''
                    }
                    <button className='font-[inter] w-full py-3 mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 cursor-pointer' onClick={login}>Login</button>
                    <p className='font-[inter] text-sm text-slate-500'>Don't have an account ?
                        <Link to={"/registration"}><span className='text-indigo-600 font-semibold font-[inter]'>Sign Up</span></Link></p>
                </div>
            </div>
            <ToastContainer />



        </>
    )
}

export default Login

