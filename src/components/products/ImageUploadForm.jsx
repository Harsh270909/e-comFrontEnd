import { Button } from '@headlessui/react';
import React, { useRef, useState } from 'react'
import { FaCloudUploadAlt } from 'react-icons/fa';
import Spinner2 from '../shared/Spinner2';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import {addProductImageAdmin } from '../../store/actions';

const ImageUploadForm = ({setOpen,product}) => {

    const fileInputRef=useRef();
    const [previewImage , setPreviewImage]=useState(null);
    const [selectedFile , setSelectedFile]=useState(null);
    const [loader,setLoader]=useState(false);
    const dispatch=useDispatch();
    const {user}=useSelector((state)=>state.auth);
    const isAdmin=user && user?.roles?.includes("ROLE_ADMIN");

    function onHandleImageChange(event){
         const file=event.target.files[0];

         if(file && ["image/jpeg","image/jpg","image/png"].includes(file.type)){
             const reader=new FileReader();
             reader.onloadend= ()=>{
                setPreviewImage(reader.result)
             };
             reader.readAsDataURL(file);
             setSelectedFile(file);
        }
        else{
            toast.error("Please select valid image file (.jpeg, .jpg, .png)")
            setPreviewImage(null);
            setSelectedFile(null);
        }
    }

   async function addNewImageHandler(event){
        event.preventDefault();
        if(!selectedFile){
            toast.error("Please select an image before saving...");
            return;
        }
        
        const formData=new FormData();
        formData.append("image",selectedFile);
        dispatch(addProductImageAdmin(formData,product,toast,setLoader,setOpen,isAdmin));
    }

    function handleClearImage(){
         setPreviewImage(null);
         setSelectedFile(null);
         fileInputRef.current.value=null;
    }

  return (
    <div className='py-5 relative h-full'>
          <form className='space-y-4' onSubmit={addNewImageHandler}>
                 <div className='flex flex-col gap-4 w-full'>
                        <label className='flex items-center gap-2 cursor-pointer text-blue-500 hover:text-blue-600 
                                          border border-dashed border-blue-500 rounded-md p-[3px] w-full justify-center
                        '>
                               <FaCloudUploadAlt size={24}/>
                               <span>Upload Product Image</span>
                               <input 
                                  type='file'
                                  ref={fileInputRef}
                                  onChange={onHandleImageChange}
                                  className='hidden'
                                  accept='.jpeg, .jpg, .png'
                               />
                        </label>

                        {previewImage && (
                            <div>
                                  <img src={previewImage} alt='Image Preview' className='h-60 rounded-md mb-2'/>

                                  <button 
                                  onClick={handleClearImage} 
                                  className='bg-rose-600 text-white px-2 py-1 rounded-md'
                                  type='button'
                                  >
                                          Clear Image
                                  </button>
                            </div>    
                        )} 
                 </div>


                   <div className='flex w-full justify-between items-center absolute bottom-4'>
                    <Button
                        disabled={loader}
                        onClick={() => setOpen(false)}
                        variant='outlined'
                        className=' py-[10px] px-4 text-sm font-bold rounded-md 
                         text-blue-500 border-2 border-blue-500 hover:text-blue-600 hover:border-blue-600 transition duration-300'
                    >
                        Cancel
                    </Button>
                    <Button
                        disabled={loader}
                        type='submit'
                        variant='contained'
                        color='primary'
                        className='text-white py-[10px] px-4 text-sm font-medium bg-blue-500 
                        hover:bg-blue-600 transition duration-300 rounded-md'
                    >
                        {loader ? (
                            <div className='flex gap-2 items-center'>
                                <Spinner2 /> Loading...
                            </div>
                        ) : (
                            <p>Update</p>
                        )}
                    </Button>
                </div>

          </form>
    </div>
  )
}

export default ImageUploadForm;