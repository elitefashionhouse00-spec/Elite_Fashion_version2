import React, { useState } from 'react'
import { getAuth, createUserWithEmailAndPassword,sendEmailVerification  } from "firebase/auth";
import { Link, useNavigate } from 'react-router-dom';
import { Oval } from 'react-loader-spinner';
import { toast, ToastContainer } from 'react-toastify';
function Registration() {

    

    const auth = getAuth();

    let [name, setName] = useState('')
    let [email, setEmail] = useState('')
    let [password, setPassword] = useState('')
    let [cpassword, setCpassword] = useState('')
    const navigate = useNavigate()
    let [loader, setLoader] = useState(false)

    let [nameError, setNameError] = useState('')
    let [emailError, setEmailError] = useState('')
    let [passwordError, setPasswordError] = useState('')
    let [cpasswordError, setCpasswordError] = useState('')




    let signup = () => {
        if (!name) {
            setNameError("Please Enter your Name")
        }
        if (!email) {
            setEmailError("Please Enter your Email")
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailError("please Enter a valid Email")
        }
        if (!password) {
            setPasswordError("Please Enter Password")
        }
        else if (!password.includes("A")) {
            setPasswordError("Please meet the password requirements")
        }
        if (!cpassword) {
            setCpasswordError("Confirm Your Password")
        }
        else if (cpassword !== password) {
            setCpasswordError("Password is not match")
        }
        if (name && email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && password && password.includes("A") && cpassword && cpassword === password) {
            setLoader(true)
            createUserWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                    // Signed up 
                    const user = userCredential.user;
                    sendEmailVerification(auth.currentUser)
                    setLoader(false)
                    toast.success("Registration Successful & we send a link to your Email, please Verify your email by link")
                    setTimeout(() => {
                        
                        navigate("/login")
                    }, 1000);

                    // ...
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setLoader(false)
                    if (errorCode.includes("auth/email-already-in-use")) {
                        toast.error("Email Already in use")
                    }
                    // ..
                });
        }


    }



    return (
        <>
            <div className='min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-indigo-50 via-white to-sky-50'>
                <div className='w-full max-w-md flex flex-col items-center gap-y-4 bg-white border border-slate-200 rounded-3xl shadow-xl shadow-indigo-100 p-8 sm:p-10'>
                    <h1 className='font-[inter] font-bold text-3xl text-center text-slate-900 mb-2'>Sign In</h1>
                    <div className='w-full'>
                        <label htmlFor="name" className='block mb-1.5 text-sm font-medium text-slate-700'>Name:</label>
                        <input type="text" name="" id="name" placeholder='Enter Your Name' className={`w-full py-3 px-4 rounded-xl bg-slate-50 text-slate-900 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-100 ${nameError ? 'border border-red-500!' : 'border border-slate-200! focus:border-indigo-500!'}`} onChange={(e) => {
                            setName(e.target.value)
                            setNameError('')
                        }}
                            value={name} />
                        {
                            nameError
                                ? <p className='mt-1.5 text-sm text-rose-600'>{nameError}</p>
                                : ''
                        }
                    </div>
                    <div className='w-full'>
                        <label htmlFor="email" className='block mb-1.5 text-sm font-medium text-slate-700'>Email:</label>
                        <input type="email" name="" id="email" placeholder='Enter Your Email' className={`w-full py-3 px-4 rounded-xl bg-slate-50 text-slate-900 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-100 ${emailError ? 'border border-red-500!' : 'border border-slate-200! focus:border-indigo-500!'}`} onChange={(e) => {
                            setEmail(e.target.value)
                            setEmailError('')
                        }}
                            value={email} />
                        {
                            emailError
                                ? <p className='mt-1.5 text-sm text-rose-600'>{emailError}</p>
                                : ''
                        }
                    </div>
                    <div className='w-full'>
                        <label htmlFor="password" className='block mb-1.5 text-sm font-medium text-slate-700'>Password:</label>
                        <input type="password" name="" id="password" placeholder='Enter a Password' className={`w-full py-3 px-4 rounded-xl bg-slate-50 text-slate-900 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-100 ${passwordError ? 'border border-red-500!' : 'border border-slate-200! focus:border-indigo-500!'}`} onChange={(e) => {
                            setPassword(e.target.value)
                            setPasswordError('')
                        }}
                            value={password} />
                        {
                            passwordError
                                ? <p className='mt-1.5 text-sm text-rose-600'>{passwordError}</p>
                                : ''
                        }
                    </div>
                    <div className='w-full'>
                        <label htmlFor="cpassword" className='block mb-1.5 text-sm font-medium text-slate-700'>Confirm Password:</label>
                        <input type="password" name="" id="cpassword" placeholder='Confirm your Password' className={`w-full py-3 px-4 rounded-xl bg-slate-50 text-slate-900 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-100 ${cpasswordError ? 'border border-red-500!' : 'border border-slate-200! focus:border-indigo-500!'}`} onChange={(e) => {
                            setCpassword(e.target.value)
                            setCpasswordError('')
                        }}
                            value={cpassword} />
                        {
                            cpasswordError
                                ? <p className='mt-1.5 text-sm text-rose-600'>{cpasswordError}</p>
                                : ''
                        }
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

                    <button className='font-[inter] w-full py-3 mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 cursor-pointer' onClick={signup}>Sign Up</button>
                    <p className='font-[inter] text-sm text-slate-500'>I have an account ? <Link to={"/login"}><span className='text-indigo-600 font-semibold font-[inter]'>Login</span></Link></p>
                </div>
            </div>
            <ToastContainer />
        </>
    )
}

export default Registration
