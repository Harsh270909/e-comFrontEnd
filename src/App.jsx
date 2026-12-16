
import { Routes,Route,BrowserRouter as Router } from 'react-router-dom';
import './App.css'
import Products from './components/products/Products';
import Home from './components/home/Home';
import Navbar from './components/shared/Navbar';
import About from './components/About';
import Contact from './components/Contact';
import { Toaster } from 'react-hot-toast';
import React from 'react';
import Cart from './components/cart/Cart';
import Login from './components/auth/Login';
import PrivateRoute from './components/PrivateRoute';
import Register from './components/auth/Register';
import CheckOut from './components/checkout/CheckOut';
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './components/admin/dashboard/Dashboard';
import AdminProducts from './components/admin/products/AdminProducts';
import Category from './components/admin/categories/Category';
import Sellers from './components/admin/sellers/Sellers';

import Orders from './components/admin/orders/Orders';

function App() {
  

  return (
   <React.Fragment>
   <Router> 
    <Navbar/>
            <Routes>
                    <Route path="/" element={<Home/>}/> 
                    <Route path="/products" element={<Products/>}/>
                    <Route path='/about' element={<About/>}/>
                    <Route path='/contact' element={<Contact/>}/>
                    <Route path='/cart' element={<Cart/>}/>
                    
                    <Route path='/' element={<PrivateRoute/>}>
                        <Route path='/checkout' element={<CheckOut/>}/>
                    </Route>

              
                    <Route element={<PrivateRoute publicPage/>}>
                                <Route path='/login' element={<Login/>}/>
                                <Route path='/register' element={<Register/>}/>
                                
                    </Route>

                     <Route path='/' element={<PrivateRoute adminOnly/>}>
                          <Route path='/admin' element={<AdminLayout/>}>
                             <Route path='' element={<Dashboard/>}/>
                             <Route path='products' element={<AdminProducts/>}/>
                             <Route path='categories' element={<Category/>}/>
                             <Route path='sellers' element={<Sellers/>}/>
                             <Route path='orders' element={<Orders/>}/>

                          </Route> 

                     </Route>
                    
            </Routes>
    </Router>
    <Toaster position='bottom-center'/>
    </React.Fragment>
   
  )
}

export default App
