
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import React, { useState } from 'react'
import FormHelperText from '@mui/material/FormHelperText'
import { Button } from '@headlessui/react';
import Spinner2 from '../../shared/Spinner2';
import { useDispatch, useSelector } from 'react-redux'
import { updateOrderStatusFromDashboard } from '../../../store/actions'
import toast from 'react-hot-toast'

const ORDER_STATUSES = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
  "Accepted"
]




const UpdateOrderForm = ({ setOpen, selectedId, selectedItem, loader, setLoader }) => {




  const [orderStatus,setOrderStatus]=useState(selectedItem?.status || 'Accepted');
  const [error,setError]=useState("");
  const dispatch=useDispatch();

   const {user}=useSelector((state)=>state.auth);
       const isAdmin=user && user?.roles?.includes("ROLE_ADMIN");


  function updateOrderStatus(event){
  
  event.preventDefault();

  if(!orderStatus){
     setError("Order Status Required");
     return;
  }
  dispatch(updateOrderStatusFromDashboard(selectedId,orderStatus,toast,setLoader,isAdmin));

}

  return (
    <div className='py-5 relative h-full'>
      <form className='space-y-4' onSubmit={updateOrderStatus}>
        <FormControl fullWidth variant='outlined' error={!error}>
          <InputLabel id='order-status-label'>Order Status</InputLabel>
          <Select
            labelId='order-status-label'
            label="Order Status"
            value={orderStatus}
            onChange={(event) => {
                 setOrderStatus(event.target.value);
                 setError("");
            }}
          >
            {ORDER_STATUSES.map((status) => (
              <MenuItem key={status} value={status}>
                {status}
              </MenuItem>
            ))}
          </Select>


          {error && <FormHelperText>{error}</FormHelperText>}
        </FormControl>

        <div className='flex w-full justify-between items-center absolute bottom-14'>
             <Button disabled={loader}
                      onClick={()=>setOpen(false)}
                      variant='outlined'
                      className=' py-[10px] px-4 text-sm font-medium text-blue-500 border-2 border-blue-500 hover:text-blue-600  hover:border-blue-600 transition duration-300'
                      >
                    Cancel
             </Button>
             <Button
             disabled={loader}
                      type='submit'
                      variant='contained'
                      color='primary'
                      className='text-white py-[10px] px-4 text-sm font-medium bg-blue-500 hover:bg-blue-600  transition duration-300'
             >
                    {loader ? (
                      <div className='flex gap-2 items-center'>
                      <Spinner2/> Loading...
                      </div>
                    )
                    :(
                      <p>Update</p>  
                    )
                    }
             </Button>
        </div>
      </form>
    </div>
  )
}

export default UpdateOrderForm;
