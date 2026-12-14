import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import Navbar from '../Layouts/Navbar'
import { RxCross1 } from "react-icons/rx";
import { getDatabase, ref, remove, set } from 'firebase/database';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import { toast, ToastContainer } from 'react-toastify';
import { CircularProgress } from 'react-loader-spinner';
import { useNavigate } from 'react-router-dom';
import { MdArrowForwardIos, MdOutlineArrowBackIos } from "react-icons/md";



function AllCollection() {


    let data = useSelector(state => state.name1.value)
    const navigate = useNavigate()
    useEffect(() => {
        if (data == null) {
            navigate("/login")
        }
    }, [])

    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 300,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderRadius: "12px"
    };
    let db = getDatabase()

    let arr = useSelector(state => state.name.value).filter((item)=> item.Price > 950 && item.Price <= 1050 )
    console.log(arr)
    

    let [vis, setVis] = useState(false)
    let [index, setIndex] = useState('')

    let vCard = (index) => {
        setIndex(index)
        setVis(true)
        setCount(0)
    }



    let deletePro = (id) => {
        setLoader(true)
        remove(ref(db, 'informations/' + id))
            .then(() => {
                setLoader(false)
                toast.success("successfully removed")
            })
            .catch(() => {
                toast.error("something went wrong")
                setLoader(false)
            })
        setVis(false)
    }

    let [editimg, setEditimg] = useState([])
    let [editcode, setEditcode] = useState('')
    let [editcolors, setEditcolors] = useState('')
    let [editpant, setEditpant] = useState('')
    let [editorna, setEditorna] = useState('')
    let [editcollect, setEditcollect] = useState('')
    let [editprice, setEditprice] = useState('')
    let [editdescription, setEditdescription] = useState('')
    let [id, setId] = useState('')
    let [loader, setLoader] = useState(false)


    let edit = (id) => {
        setId(id)
        arr.find(item => {
            if (item.id === id) {
                setEditimg(item.Image)
                setEditcode(item.Code)
                setEditcolors(item.Colors)
                setEditpant(item.Pant)
                setEditorna(item.Orna)
                setEditcollect(item.Collect)
                setEditprice(item.Price)
                setEditdescription(item.TextArea)
            }
            return
        })
        handleOpen()
    }




    let [count, setCount] = useState(0)

    let plus = () => {
        setCount(prev =>
            prev < arr[index].Image.length - 1 ? prev + 1 : 0
        )
    }

    let minus = () => {
        setCount(prev =>
            prev > 0 ? prev - 1 : arr[index].Image.length - 1
        )
    }
    let [preimg, setPreimg] = useState([])



    let colimgfret = (e) => {

        setPreimg(Array.from(e.target.files).map(item => URL.createObjectURL(item)))
        setEditimg(e)

    }


    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => {
        setOpen(false)
        setPreimg([])
    };



    let update = () => {
        setCount(0)
        setLoader(true)

        if (!Array.isArray(editimg)) {
            Promise.all(
                Array.from(editimg.target.files).map(item => {
                    let formdata = new FormData()
                    formdata.append("file", item)
                    formdata.append("upload_preset", 'EliteFashiion')
                    return fetch("https://api.cloudinary.com/v1_1/z7dn9zdp/image/upload", {
                        method: "POST",
                        body: formdata
                    })
                        .then(res => {
                            if (!res.ok) {
                                throw new Error("Upload faild")
                            }
                            return res.json()
                        })
                        .then(res => {
                            if (!res.secure_url) {
                                throw new Error("URL not found")
                            }
                            return res.secure_url
                        })
                })
            )
                .then((res) => {
                return    set(ref(db, 'informations/' + id), {
                        Image: res,
                        Code: editcode,
                        Colors: editcolors,
                        Pant: editpant,
                        Orna: editorna,
                        Price: editprice,
                        Collect: editcollect,
                        TextArea: editdescription
                    })
                   .then(()=> toast.success("Successfully Updated"))
                   .catch(()=> toast.error("Something Went Wrong"))
                })
                .catch(() => {
                    toast.error("Something Went Wrong")
                })
                .finally(() => {
                    setLoader(false)
                    handleClose()
                })

        }

        else {
            set(ref(db, 'informations/' + id), {
                Image: editimg,
                Code: editcode,
                Colors: editcolors,
                Pant: editpant,
                Orna: editorna,
                Price: editprice,
                Collect: editcollect,
                TextArea: editdescription
            })
                .then(() => {
                    handleClose()
                    setLoader(false)
                    toast.success("Successfully Updated")
                })
                .catch(() => {
                    toast.error("Something Went Wrong")
                    setLoader(false)
                })
                .finally(()=> handleClose())
        }


    }




    return (
        <>
            <Navbar />

            <div className={`relative`}>


                <ul className="  w-[90%] mx-auto flex flex-col gap-y-4 bg-white my-7">
                    {arr.map((item, index) => (
                        <li key={index} className="shadow-[0_0_15px_rgba(0,0,0,0.2)] rounded-lg flex items-center justify-between gap-3 px-4 py-2.5" onClick={() => vCard(index)}>
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">{item.Code}</h2>
                                <p className="text-sm text-gray-500">
                                    {`${item.Colors} Colors ${item.Pant} Pant ${item.Orna} Orna`}
                                </p>
                                <p className="text-xs text-gray-400">{`from ${item.Collect}`}</p>
                            </div>
                            <p className="font-semibold text-gray-900">{`৳${item.Price}`}</p>
                        </li>
                    ))}
                </ul>


                {
                    vis
                        ?
                        <div className='absolute w-full top-0 right-0'>

                            <div className='bg-blue-950 inline-block p-2 rounded-full absolute top-0 right-3' onClick={() => setVis(false)}>
                                <RxCross1 className='text-white' />
                            </div>
                            <div className="w-9/10 overflow-hidden rounded-[18px] border border-[#eee] bg-white font-[Arial] text-[#202124] shadow-[0_8px_30px_rgba(0,0,0,0.07)] my-6 mx-auto py-7">


                                <div className='flex items-center justify-center gap-x-6'>
                                    <div className='inline-block p-3 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.07)]' onClick={minus}><MdOutlineArrowBackIos className='text-2xl' /></div>
                                    <div className=" relative w-50 lg:w-60 xl:w-70 2xl:w-80 h-60.5 lg:h-70.5 xl:h-80.5 2xl:h-90.5 bg-[#f7f7f7] p-3">
                                        <img
                                            src={arr[index] && arr[index].Image[count]}
                                            alt="Product 507"
                                            className="h-full w-full rounded-xl object-top object-cover"
                                        />
                                    </div>
                                    <div className='inline-block p-3 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.07)]' onClick={plus}><MdArrowForwardIos className='text-2xl ' /></div>
                                </div>




                                <div className="pt-4 px-4">

                                    <span className="mx-auto block w-12.5 rounded-sm bg-[#fefefe] px-2 py-0.5 text-center text-lg font-semibold text-[#222] shadow-[0_0_15px_rgba(0,0,0,0.2)]">
                                        {arr[index] && arr[index].Code}
                                    </span>

                                    <div>


                                        <h2 className="my-3 text-xl font-semibold font-[inter]">
                                            Product Details
                                        </h2>
                                    </div>


                                    <div className="flex flex-col">

                                        <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                                            <span className="text-[13px] text-[#777] font-[inter]">Color</span>
                                            <span className="text-right text-[13px] font-semibold font-[inter]">
                                                {arr[index]&&arr[index].Colors}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                                            <span className="text-[13px] text-[#777] font-[inter]">Pant</span>
                                            <span className="text-right text-[13px] font-semibold font-[inter]">
                                                {arr[index] && arr[index].Pant}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                                            <span className="text-[13px] text-[#777] font-[inter]">Orna</span>
                                            <span className="text-right text-[13px] font-semibold font-[inter]">
                                                {arr[index]&&arr[index].Orna}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                                            <span className="text-[13px] text-[#777] font-[inter]">
                                                Collected From
                                            </span>
                                            <span className="text-right text-[13px] font-semibold font-[inter]">
                                                {arr[index]&&arr[index].Collect}
                                            </span>
                                        </div>

                                    </div>

                                        {
                                            arr[index] && arr[index].TextArea
                                                ? <div className='border-b border-[#f0f0f0] py-1'>
                                                    <p className='text-center text-[13px] font-semibold font-[inter]'>{arr[index].TextArea}</p>
                                                </div>
                                                : ''
                                        }

                                  

                                    <div className="mt-3 flex items-center justify-between rounded-sm bg-[#f7f9fc] px-3 py-1">
                                        <span className="text-[13px] text-[#777]">
                                            Price
                                        </span>

                                        <span className="text-[22px] text-[#222] font-semibold">
                                            {`৳${arr[index]&&arr[index].Price}`}
                                        </span>
                                    </div>


                                    <div className="mt-3 flex gap-3 justify-center">


                                        <button className='h-9.5 px-10 align-middle text-base bg-[#b6b6fa79] font-semibold text-blue-500 font-[inter] rounded-md ' onClick={() => edit(arr[index].id)}>Edit</button>
                                        <button className='h-9.5 px-10 align-middle text-base bg-[#fff0f0] text-[#e53935] font-semibold font-[inter] rounded-md ' onClick={() => deletePro(arr[index].id)}>Delete</button>




                                    </div>

                                </div>
                            </div>
                        </div>
                        : ''
                }
            </div>


            <Modal
                keepMounted
                open={open}
                aria-labelledby="keep-mounted-modal-title"
                aria-describedby="keep-mounted-modal-description"
            >
                <Box sx={style}>
                    <div className='flex items-center flex-col gap-y-5'>
                        <div>

                            <div className='flex justify-center items-center gap-3'>
                                {
                                    preimg.length > 0
                                        ?
                                        preimg.map((item, index) => {
                                            return <div className='w-5/10 h-30 overflow-hidden' key={index} >
                                                <img src={item} alt="" className='w-full h-full object-cover object-top' />
                                            </div>
                                        })


                                        :
                                        Array.isArray(editimg) &&
                                        editimg.map((item, index) => {
                                            return <div className='w-5/10 h-30 overflow-hidden' key={index} >
                                                <img src={item} alt="" className='w-full h-full object-cover object-top' />
                                            </div>
                                        })
                                }
                            </div>

                            <label htmlFor="image" className='py-1 px-2.5 bg-blue-500 text-white'>Upload a image</label>
                            <input type="file" id='image' className='hidden!' multiple onChange={(e) => colimgfret(e)} />
                        </div>

                        <input type="number" name="" id="" placeholder='Code Number' value={editcode} onChange={(e) => setEditcode(e.target.value)} />
                        <input type="number" name="" id="" placeholder='Colors' value={editcolors} onChange={(e) => setEditcolors(e.target.value)} />
                        <input type="text" name="" id="" placeholder='Pant' value={editpant} onChange={(e) => setEditpant(e.target.value)} />
                        <input type="text" name="" id="" placeholder='Orna' value={editorna} onChange={(e) => setEditorna(e.target.value)} />
                        <input type="text" name="" id="" placeholder='Collect' value={editcollect} onChange={(e) => setEditcollect(e.target.value)} />
                        <input type="number" name="" id="" placeholder='Price' value={editprice} onChange={(e) => setEditprice(e.target.value)} />
                        <textarea name="" id="" placeholder='Description' value={editdescription} onChange={(e) => setEditdescription(e.target.value)} className='border border-gray-300 rounded-md p-2 w-full' ></textarea>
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
                        <div>
                            <button className='py-1 px-3 bg-blue-500 font-[inter] text-white rounded-md me-2' onClick={handleClose}>Cancel</button>
                            <button className='py-1 px-3 bg-blue-500 font-[inter] text-white rounded-md ' onClick={update}>Update</button>
                        </div>

                    </div>

                </Box>
            </Modal>

            <ToastContainer />

        </>
    )
}

export default AllCollection
