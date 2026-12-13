import React, { useEffect } from 'react'
import {
  createRoutesFromElements,
  createBrowserRouter,
  Route,
  RouterProvider,
} from "react-router-dom";
import Products from './Pages/Products';
import InputField from './Pages/InputField';
import Search from './Pages/Search';
import { getDatabase, ref, onValue } from "firebase/database";
import { useDispatch, useSelector } from 'react-redux';
import { informations } from './CounterSlice';
import AllCollection from './Pages/AllCollection';
import Registration from './Pages/Registration';
import Login from './Pages/Login';
import Settings from './Pages/Settings';


function App() {

  
  const db = getDatabase();
  const dispatch = useDispatch()

  useEffect(()=>{
    const starCountRef = ref(db, 'informations/');
     const unsubscribe =   onValue(starCountRef, (snapshot) => {
          const data = snapshot
          let arr2 = []
          data.forEach(item=>{
            arr2.push({...item.val(),id:item.key})
          })
          dispatch(informations(arr2))
        });

        return ()=> unsubscribe()


  },[])


  



  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="/inputfield" element={<InputField />}></Route>
        <Route path='/search' element={<Search/>}></Route>
        <Route path='/allcollection' element={<AllCollection/>}></Route>
        <Route path='/' element={<Products/>}></Route>
        <Route path='/registration' element={<Registration/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/settings' element={<Settings/>}></Route>
      </Route>
    )
  );
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
