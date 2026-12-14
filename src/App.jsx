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
import { useDispatch } from 'react-redux';
import { informations } from './CounterSlice';
import AllCollection from './Pages/AllCollection';
import Registration from './Pages/Registration';
import Login from './Pages/Login';
import Settings from './Pages/Settings';
import Product1 from './Pages/Product1';
import Product2 from './Pages/Product2';
import Product3 from './Pages/Product3';
import Product4 from './Pages/Product4';
import Product5 from './Pages/Product5';
import Product6 from './Pages/Product6';
import Product7 from './Pages/Product7';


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
        <Route path='/product1' element={<Product1/>}></Route>
        <Route path='/product2' element={<Product2/>}></Route>
        <Route path='/product3' element={<Product3/>}></Route>
        <Route path='/product4' element={<Product4/>}></Route>
        <Route path='/product5' element={<Product5/>}></Route>
        <Route path='/product6' element={<Product6/>}></Route>
        <Route path='/product7' element={<Product7/>}></Route>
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
