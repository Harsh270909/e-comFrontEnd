import React from 'react'
import { FaBuilding, FaCheckCircle, FaEdit, FaStreetView, FaTrash } from 'react-icons/fa';
import {MdLocationCity, MdPinDrop, MdPublic} from 'react-icons/md';
import { useDispatch, useSelector } from 'react-redux'
import { selectedUserCheckOutAddress as selectCheckoutAddress } from '../../store/actions';

const AddressList = ({addresses,setSelectedAddress,setOpenAddressModal,setOpenDeleteModal}) => {

    const dispatch=useDispatch();
    const { selectedUserCheckOutAddress: selected } = useSelector((state)=>state.auth);

    const handleAddressSelection=(address)=>{
         dispatch(selectCheckoutAddress(address));
    };

    function onDeleteButtonHandler(address){
         setSelectedAddress(address);
         setOpenDeleteModal(true);


    }
    function onEditButtonHandler(addresses){
        setSelectedAddress(addresses);
        setOpenAddressModal(true);
    }

  return (
    <div className='space-y-4 '>
        {
            addresses.map((address)=>(
            
                <div key={address.addressId}
                  onClick={()=>handleAddressSelection(address)}
                  className={`p-4 border rounded-md cursor-pointer relative 
                    ${
                        selected?.addressId===address.addressId ?
                        "bg-green-100":"bg-white"
                    }`}
                >
                        <div className='flex items-start'>
                            <div className='space-y-1'>
                                 <div className='flex items-center'>
                                       <FaBuilding size={14} className='mr-2 text-blue-500'/>
                                       <p className='font-semibold'>{address.buildingName}</p>
                                       {selected?.addressId===address.addressId && (
                                        <FaCheckCircle className='text-green-500 ml-2'/>
                                       )}
                                 </div>
                                 <div className='flex items-center'>
                                       <FaStreetView size={17} className='mr-2 text-blue-500'/>
                                       <p>{address.street}</p>
                                 </div>
                                 <div className='flex items-center'>
                                       <MdLocationCity size={17} className='mr-2 text-blue-500'/>
                                       <p>{address.city},{address.state}</p>
                                 </div>
                                 <div className='flex items-center'>
                                       <MdPinDrop size={17} className='mr-2 text-blue-500'/>
                                       <p>{address.pincode}</p>
                                 </div>
                                 <div className='flex items-center'>
                                       <MdPublic size={17} className='mr-2 text-blue-500'/>
                                       <p>{address.country}</p>
                                 </div>
                            </div>
                        </div>
                    <div className='flex gap-3 absolute top-4 right-2'>
                        <button onClick={()=>{onEditButtonHandler(address) }}>
                            <FaEdit size={18} className='text-teal-500 hover:text-teal-700'/>
                        </button>
                         <button onClick={()=>{onDeleteButtonHandler(address) }} >
                            <FaTrash size={17} className='text-rose-500 hover:text-rose-700'/>
                        </button>
                    </div>
                </div>
            ))
        }
    </div>
  )
}

export default AddressList