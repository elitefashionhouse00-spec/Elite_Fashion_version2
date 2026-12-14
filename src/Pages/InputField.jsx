import React, { useEffect, useState } from 'react'
import Navbar from '../Layouts/Navbar'
import { getDatabase, push, ref, set } from "firebase/database";
import app from '../FirebaseConfig';
import { CircularProgress } from 'react-loader-spinner';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';


// validation...



function InputField() {


  let data = useSelector(state => state.name1.value)
  const navigate = useNavigate()
  useEffect(() => {
    if (data == null) {
      navigate("/login")
    }
  }, [])

  let [image, setImage] = useState(null)
  let [code, setCode] = useState('')
  let [colors, setColors] = useState('')
  let [pant, setPant] = useState('')
  let [orna, setOrna] = useState('')
  let [price, setPrice] = useState('')
  let [textarea, setTextarea] = useState('')
  let [collect, setCollect] = useState('')
  let [preview, setPreview] = useState([])
  let [loader, setLoader] = useState(false)


  const db = getDatabase();


  let save = () => {

    if (!image) {
      toast.error("Please upload a image")
      return
    }

    if (!code) {
      toast.error("Please enter a code number")
      return
    }

    if (!colors) {
      toast.error("Please enter the number of colors")
      return
    }

    if (!pant) {
      toast.error("Please enter the pant type")
      return
    }

    if (!orna) {
      toast.error("Please enter the orna type")
      return
    }

    if (!price) {
      toast.error("Please enter the price")
      return
    }

    if (!collect) {
      toast.error("Please enter the collection location")
      return
    }
    if (image && code && colors && pant && orna && price && collect) {
      setLoader(true)
      Promise.all(
        Array.from(image.target.files).map(item => {
          let formdata = new FormData()
          formdata.append("file", item)
          formdata.append("upload_preset", 'EliteFashiion')
          return fetch("https://api.cloudinary.com/v1_1/z7dn9zdp/image/upload", {
            method: "POST",
            body: formdata
          })
            .then(res => {
              if (!res.ok) {
                throw new Error("Image upload failed")
              }
              return res.json()
            })
            .then(res => {
              if (!res.secure_url) {
                throw new Error("Url Not Found")
              }
              return res.secure_url
            }
            )
        }))

        .then(res => {
        
          return set(push(ref(db, 'informations/')), {
            Image: res,
            Code: code,
            Colors: colors,
            Pant: pant,
            Orna: orna,
            Price: price,
            Collect: collect,
            TextArea: textarea
          })
            .then(() => {
              setImage(null)
              setCode('')
              setColors('')
              setPant('')
              setOrna('')
              setPrice('')
              setCollect('')
              setTextarea('')
              setPreview([])
              toast.success("Your information has been saved successfully! You can find it on the Home page under 'Search' or 'All Collection'. ")

              navigate("/")

            })
        })

        .catch(() => {
          toast.error("Something went wrong!");
        })

        .finally(() => setLoader(false))

    }

  }



  let CollectImg = (e) => {
    setImage(e)
    setPreview(Array.from(e.target.files).map(item => URL.createObjectURL(item)))
  }



  return (

    <>
      <Navbar />
      <div className={`lg:w-6/10 relative xl:w-5/10 2xl:w-4/10 bg-blue-100 flex flex-col gap-y-7 items-center mx-auto  py-12 px-2 rounded-2xl ${loader ? "before before:absolute before:h-full before:w-full before:bg-[#2322227a] before:top-0 before:left-0 before:content-['']" : ''}`}>
        <h1 className='font-[inter] font-semibold text-[26px]'>Information Box</h1>
        <div className='w-full flex flex-col items-center'>
          <div className='flex gap-x-3 flex-wrap justify-center'>
            {
              preview.map((item, index) => {
                return <label className='w-40 h-40 rounded-md' htmlFor="image" key={index}>
                  <img src={item} className='w-full h-full object-cover rounded-md' alt="" />
                </label>
              })
            }
          </div>


          <label htmlFor="image" className='w-45 text-center py-1 px-4 bg-blue-500 inline-block! rounded-md text-white'>Upload a image</label>
          <input type="file" id='image' className='hidden!' multiple onChange={(e) => CollectImg(e)} />
        </div>
        <div className='w-full px-3'>
          <label htmlFor="code" className='ms-1!'>Code Number: </label>
          <input type="number" id='code' placeholder='Enter Code Number' onChange={(e) => setCode(e.target.value)} value={code} />
        </div>
        <div className='w-full px-3'>
          <label htmlFor="colors" className='ms-1!'>Colors:</label>
          <input type="number" id='colors' placeholder='How many colors' onChange={(e) => setColors(e.target.value)} value={colors} />
        </div>
        <div className='w-full px-3'>
          <label htmlFor="pant" className='ms-1!'>Pant:</label>
          <input type="text" id='pant' placeholder='Enter Pant Type' onChange={(e) => setPant(e.target.value)} value={pant} />
        </div>
        <div className='w-full px-3'>
          <label htmlFor="orna" className='ms-1!'>Orna:</label>
          <input type="text" id='orna' placeholder='Enter Orna Type' onChange={(e) => setOrna(e.target.value)} value={orna} />
        </div>
        <div className='w-full px-3'>
          <label htmlFor="price" className='ms-1!'>Price:</label>
          <input type="number" id='price' placeholder="Enter Cloth's Price" onChange={(e) => setPrice(e.target.value)} value={price} />
        </div>
        <div className='w-full px-3'>
          <label htmlFor="collect" className='ms-1!'>Collect:</label>
          <input type="text" id="collect" placeholder='Where is this collected from?' onChange={(e) => setCollect(e.target.value)} value={collect} />
        </div>
        <div className='w-full px-3'>
          <label htmlFor="textarea">Enter Something that you want:</label>
          <textarea name="" id="textarea" className='w-full border border-[#acacac] rounded-md py-1 px-3 font-[inter]' rows={3} onChange={(e) => setTextarea(e.target.value)}></textarea>
        </div>

        <button onClick={save} className='py-1.5 px-5 bg-blue-500 text-white font-[inter] rounded-sm cursor-pointer text-base'>Save</button>
      </div>


      {
        loader
          ? <div className='fixed flex justify-center w-full top-[50%]'>
            <CircularProgress
              height="50"
              width="50"
              color="#000000"
              ariaLabel="circular-progress-loading"
              wrapperStyle={{}}
              wrapperClass="wrapper-class"
              visible={true}
              strokeWidth={2}
              animationDuration={1}
            />
          </div>
          : ''
      }

      <ToastContainer />



    </>



  )
}

export default InputField

