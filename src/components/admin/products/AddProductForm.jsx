import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import InputField from '../../shared/InputField';
import { Button } from '@headlessui/react';
import { useDispatch, useSelector } from 'react-redux';
import { addNewProductFromDashboard, fetchCategories, updateAdminDashboardProduct } from '../../../store/actions';
import toast from 'react-hot-toast';
import Spinner2 from '../../shared/Spinner2';
import SelectTextField from '../../shared/SelectTextField';
import Skeleton from '../../shared/Skeleton';
import ErrorPage from '../../shared/ErrorPage';

const AddProductForm = ({ setOpen, product, update = false }) => {

    const [loader, setLoader] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState();
    const dispatch = useDispatch();

    const { categories } = useSelector((state) => state.products);
    const { categoryLoader,errorMessage } = useSelector((state) => state.errors);
     const {user}=useSelector((state)=>state.auth);
            const isAdmin=user && user?.roles?.includes("ROLE_ADMIN");

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors }
    } = useForm({ mode: "onTouched" });

    function saveProductHandler(data) {
        if (!update) {
              const sendData = {
                ...data,
                categoryId: selectedCategory.categoryId,

            };
            dispatch(addNewProductFromDashboard(sendData,toast,reset,setLoader,setOpen,isAdmin))
        }
        else {
            const sendData = {
                ...data,
                id: product.id,
            };
            dispatch(updateAdminDashboardProduct(sendData, toast, reset, setLoader, setOpen,isAdmin))
        }
    };

    useEffect(() => {
        if (update && product) {
            setValue("productName", product?.productName);
            setValue("price", product?.price);
            setValue("quantity", product?.quantity);
            setValue("discount", product?.discount);
            setValue("specialPrice", product?.specialPrice);
            setValue("description", product?.description);
        }
    }, [update, product])

    useEffect(() => {
        if (!update) {
            dispatch(fetchCategories());
        }
    }, [dispatch, update]);

     useEffect(() => {
        if (categoryLoader && categories) {
           setSelectedCategory(categories[0]);
        }
    }, [categoryLoader ,categories]);

    if(categoryLoader){
        return <Skeleton/>
    }
    if(errorMessage){
        return <ErrorPage message={errorMessage}/>
    }
    


    return (
        <div className='py-5 relative h-full'>
            <form className='space-y-4' onSubmit={handleSubmit(saveProductHandler)}>

                
                <div className={`grid grid-cols-1 gap-4 w-full ${!update ? 'md:grid-cols-2' : ''}`}>
                    <InputField
                        label="Product Name"
                        required
                        id="productName"
                        type="text"
                        placeholder="Product name"
                        message="product name is required"
                        register={register}
                        errors={errors}
                    />
                    {!update && (
                        <SelectTextField
                            label="Select Category"
                            select={selectedCategory}
                            setSelect={setSelectedCategory}
                            lists={categories}
                        />
                    )}
                </div>

                
                <div className='grid md:grid-cols-2 grid-cols-1 gap-4 w-full'>
                    <InputField
                        label="Price"
                        required
                        id="price"
                        type="number"
                        message="product price is required"
                        placeholder="Product price"
                        register={register}
                        errors={errors}
                    />
                    <InputField
                        label="Quantity"
                        required
                        id="quantity"
                        type="number"
                        message="quantity is required"
                        placeholder="Quantity"
                        register={register}
                        errors={errors}
                    />
                </div>

                
                <div className='grid md:grid-cols-2 grid-cols-1 gap-4 w-full'>
                    <InputField
                        label="Discount"
                        required
                        id="discount"
                        type="number"
                        message="discount field is required"
                        placeholder="Product Discount"
                        register={register}
                        errors={errors}
                    />
                    <InputField
                        label="Special Price"
                        required
                        id="specialPrice"
                        type="number"
                        message="specialprice field is required"
                        placeholder="Special Price"
                        register={register}
                        errors={errors}
                    />
                </div>

                
                <div className='flex flex-col gap-2 w-full'>
                    <label htmlFor='desc' className='font-semibold text-sm text-slate-800'>
                        Description
                    </label>
                    <textarea
                        rows={8}
                        maxLength={255}
                        placeholder="Add product description..."
                        className={`px-4 py-2 w-full border outline-none bg-transparent text-slate-800 rounded-md ${
                            errors["description"]?.message ? "border-red-500" : "border-slate-700"
                        }`}
                        {...register("description", {
                            required: { value: true, message: "description is required" },
                        })}
                    />
                    {errors["description"]?.message && (
                        <p className="text-sm font-semibold text-red-600 mt-0">
                            {errors["description"]?.message}
                        </p>
                    )}
                </div>

       
                <div className='flex w-full justify-between items-center absolute bottom-4'>
                    <Button
                        disabled={loader}
                        onClick={() => setOpen(false)}
                        variant='outlined'
                        className='py-[10px] px-4 text-sm font-medium rounded-md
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

                           ( 
                            !update ? 
                                <p>Save product</p>
                                :
                                <p>Update</p>
                           )
                        )}
                    </Button>
                </div>

            </form>
        </div>
    )
}

export default AddProductForm