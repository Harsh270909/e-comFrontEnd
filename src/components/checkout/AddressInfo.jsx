
import React, { useState } from 'react'
import Skeleton from '../shared/Skeleton';
import { FaAddressBook } from 'react-icons/fa';
import AddressInfoModal from './AddressInfoModal';
import AddAddressForm from './AddAddressForm';
import { useDispatch, useSelector } from 'react-redux';
import AddressList from './AddressList';
import DeleteModal from './DeleteModal';
import { deleteUserAddress } from '../../store/actions';
import toast from 'react-hot-toast';

export const AddressInfo = ({address}) => {
 
    const noAddressExit=!address || address.length===0;
    const {isLoading,btnLoader}=useSelector((state)=>state.errors);
    
    const [openAddressModal,setOpenAddressModal]=useState(false);
    const [selectedAddress,setSelectedAddress]=useState("");

    const [openDeleteModal,setOpenDeleteModal]=useState(false);
    const dispatch=useDispatch();

    function addNewAddressHandler(){
        setSelectedAddress("");
        setOpenAddressModal(true);
    };

    function deleteAddressHandler()
    {
        dispatch(deleteUserAddress(
            toast,selectedAddress?.addressId,
            setOpenDeleteModal
        ))
    }

 
    return (
    <div className='pt-4 '>
         {
            noAddressExit ? 
            (<div className='p-6 rounded-mg mx-w-md max-auto flex flex-col items-center justify-center'>
                    <FaAddressBook size={50} className='text-blue-500 mb-4'/>
                    <h1  className='text-slate-900 text-center font-semibold text-2xl mb-2'>
                          No Address Added Yet
                    </h1>
                    <p  className='text-slate-800 text-center mb-2'>
                          Please add your address to complete purchase
                    </p>
                    <button
                       onClick={addNewAddressHandler} 
                    className='px-4 py-2 bg-blue-500 text-white font-medium rounded hover:bg-blue-600'>
                        Add Address
                    </button>
            </div>) :

            (<div className='relative p-6 rounded-lg max-w-md mx-auto'>
                    <h1 className='text-slate-800 text-center font-bold text-2xl'>
                        Select Adderss
                    </h1>
                    {
                            isLoading ? 
                                      (
                                         <div className='py-4 px-8'> <Skeleton/></div>
                                      )
                                      :
                                      (
                                        <>
                                      <div className='space-y-4 pt-6'>
                                          <AddressList addresses={address}  
                                                     setSelectedAddress={setSelectedAddress}
                                                    setOpenAddressModal={setOpenAddressModal}
                                                    setOpenDeleteModal={setOpenDeleteModal}
                                          />
                                      </div>
                                      {address.length>0 && (
                                        <div className='mt-4 '>
                                            <button onClick={addNewAddressHandler}
                                             className='px-4 py-2 bg-blue-500 text-white font-medium rounded hover:bg-blue-600'>
                                                Add More
                                            </button>
                                        </div>
                                      )}
                                      </>
                                      )
                    }
            </div>)
         }

        <AddressInfoModal open={openAddressModal} setOpen={setOpenAddressModal} address={selectedAddress} >
            <AddAddressForm setOpenAddressModal={setOpenAddressModal} address={selectedAddress} />
        </AddressInfoModal>

        <DeleteModal
          loader={btnLoader}
          open={openDeleteModal}
          setOpen={setOpenDeleteModal}
          title={"Delete Address"}
          deleteAddressHandler={deleteAddressHandler}
        ></DeleteModal>
    </div>
  )
}
