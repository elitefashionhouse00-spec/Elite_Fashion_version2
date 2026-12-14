import React, { useEffect, useRef, useState } from 'react'
import Navbar from '../Layouts/Navbar';
import { Link, useNavigate } from 'react-router-dom';
import { getDatabase, ref, onValue } from "firebase/database";
import { useSelector } from 'react-redux';


// total collection, 


function Products() {

  let data = useSelector(state => state.name1.value)
  const navigate = useNavigate()
  useEffect(() => {
    if (data == null) {
      navigate("/login")
    }
  }, [])

  const db = getDatabase();
  let [price1, setPrice1] = useState('')
  let [price2, setPrice2] = useState('')
  let [price3, setPrice3] = useState('')
  let [price4, setPrice4] = useState('')
  let [price5, setPrice5] = useState('')
  let [price6, setPrice6] = useState('')


  let arr2 = useSelector(state => state.name.value)

  useEffect(() => {
    setPrice1(arr2.filter(item => item.Price <= 650).length)
    setPrice2(arr2.filter(item => item.Price > 650 && item.Price <= 750).length)
    setPrice3(arr2.filter(item => item.Price > 750 && item.Price <= 850).length)
    setPrice4(arr2.filter(item => item.Price > 850 && item.Price <= 950).length)
    setPrice5(arr2.filter(item => item.Price > 950 && item.Price <= 1050).length)
    setPrice6(arr2.filter(item => item.Price > 1050).length)
  }, [arr2])



  let text = "Welcome, to Elite_Fashion Stock Management System"
  let heaRef = useRef()
  let count = 0;
  useEffect(() => {

    let stop = setInterval(() => {
      heaRef.current.textContent += text[count]
      count++
      if (count > text.length - 1) {
        clearInterval(stop)
      }
    }, 80);


    return (() => {
      clearInterval(stop)
    })



  }, [])






  return (
    <>


      <Navbar />





      <div className='min-h-40 bg-blue-100 py-8 px-10'>
        <h1 className='font-[raleway] text-[1.2rem] font-bold w-7/10 text-[#00000095] before before:w-1 before:h-full before:absolute relative before:bg-[#2a2424e4] before:top-0 before:-left-4 before:content-[""]' ref={heaRef}></h1>
      </div>

      <div className='flex gap-5 flex-wrap py-4 px-1.5 justify-center'>
        <Link to={"/product1"} className='w-[45%] h-37.5 flex flex-col items-center justify-center rounded-2xl bg-blue-50 border border-[#d8f0f8ca]'>
          <p className='text-2xl font-semibold font-[inter] mb-2 text-[#4d4d4d]'>Total </p>
          <span className='text-xl font-medium text-[#4d4d4d]'>{`${arr2.length} Collections`}</span>
        </Link>

        <Link to={"/product2"} className='w-[45%] h-37.5 flex flex-col items-center justify-center rounded-2xl bg-blue-50 border border-[#d8f0f8ca]'>
          <p className='text-xl font-semibold font-[inter] mb-2 text-[#4d4d4d]'>৳650 & below</p>
          <span className='text-lg font-medium text-[#4d4d4d]'>{`${price1} Collections`}</span>
        </Link>
        <Link to={"/product3"} className='w-[45%] h-37.5 flex flex-col items-center justify-center rounded-2xl bg-blue-50 border border-[#d8f0f8ca]'>
          <p className='text-xl font-semibold font-[inter] mb-2 text-[#4d4d4d]'>৳651 – ৳750 </p>
          <span className='text-lg font-medium text-[#4d4d4d]'>{`${price2} Collections`}</span>
        </Link>
        <Link to={"/product4"} className='w-[45%] h-37.5 flex flex-col items-center justify-center rounded-2xl bg-blue-50 border border-[#d8f0f8ca]'>
          <p className='text-xl font-semibold font-[inter] mb-2 text-[#4d4d4d]'>৳751 – ৳850 </p>
          <span className='text-lg font-medium text-[#4d4d4d]'>{`${price3} Collections`}</span>
        </Link>
        <Link to={"/product5"} className='w-[45%] h-37.5 flex flex-col items-center justify-center rounded-2xl bg-blue-50 border border-[#d8f0f8ca]'>
          <p className='text-xl font-semibold font-[inter] mb-2 text-[#4d4d4d]'>৳851 – ৳950 </p>
          <span className='text-lg font-medium text-[#4d4d4d]'>{`${price4} Collections`}</span>
        </Link>
        <Link to={"/product6"} className='w-[45%] h-37.5 flex flex-col items-center justify-center rounded-2xl bg-blue-50 border border-[#d8f0f8ca]'>
          <p className='text-xl font-semibold font-[inter] mb-2 text-[#4d4d4d]'>৳951 – ৳1,050 </p>
          <span className='text-lg font-medium text-[#4d4d4d]'>{`${price5} Collections`}</span>
        </Link>
        <Link to={"/product7"} className='w-[45%] h-37.5 flex flex-col items-center justify-center rounded-2xl bg-blue-50 border border-[#d8f0f8ca]'>
          <p className='text-xl font-semibold font-[inter] mb-2 text-[#4d4d4d]'>Above ৳1,050 </p>
          <span className='text-lg font-medium text-[#4d4d4d]'>{`${price6} Collections`}</span>
        </Link>



      </div>





      <Link to={"/inputfield"}> <button className='fixed bottom-5 right-2 py-1 px-3 rounded-md text-white bg-blue-400 text-base'>Add New Collection</button></Link>











    </>
  )
}

export default Products
