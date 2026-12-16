import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FaAddressCard } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';

import Spinner2 from '../shared/Spinner2';
import InputField from '../shared/InputField';
import toast from 'react-hot-toast';
import { addUserAddress } from '../../store/actions';

const AddAddressForm = ({setOpenAddressModal,address}) => {

    const { btnLoader } = useSelector((state) => state.errors);
    const dispatch=useDispatch();
    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = useForm({
        mode: "onTouched",
    });

    const onSaveAddressHandler = async (data) => {
      
        dispatch(addUserAddress(
            data,
            toast,
            address?.addressId,
            setOpenAddressModal
        )
        );
    
        reset();
    };

    useEffect(()=>{
        if(address?.addressId){
           setValue("buildingName",address?.buildingName);
           setValue("city",address?.city);
           setValue("state",address?.state);
           setValue("street",address?.street);
           setValue("pincode",address?.pincode);
           setValue("country",address?.country);
        }
    },[address]);

    return (
        <form
            onSubmit={handleSubmit(onSaveAddressHandler)}
            className="w-full"
        >

        
            <div className="flex items-center justify-center gap-2
                            border-b border-slate-200
                            pb-4 mb-6">

                <FaAddressCard
                    className="text-blue-500"
                    size={27}
                />

                <h1 className="text-slate-800 text-2xl sm:text-3xl font-bold">
                    {!address?.addressId ?
                    "Add Address" :"Update Address"
                    }
                </h1>

            </div>


        
            <div className="grid grid-cols-1 sm:grid-cols-2
                            gap-x-5 gap-y-4">

    
                <InputField
                    label="Building Name"
                    
                    id="buildingName"
                    type="text"
                    register={register}
                    errors={errors}
                    message="*Building name is required"
                    placeholder="Enter building name"
                />

        
                <InputField
                    label="City"
                    required
                    id="city"
                    type="text"
                    register={register}
                    errors={errors}
                    message="*City is required"
                    placeholder="Enter your city"
                />

            
                <InputField
                    label="State"
                    required
                    id="state"
                    type="text"
                    register={register}
                    errors={errors}
                    message="*State is required"
                    placeholder="Enter your state"
                />

                
                <InputField
                    label="Pincode"
                    required
                    id="pincode"
                    type="text"
                    register={register}
                    errors={errors}
                    message="*Pincode is required"
                    placeholder="Enter your pincode"
                />

        
                <InputField
                    label="Street"
                    required
                    id="street"
                    type="text"
                    register={register}
                    errors={errors}
                    message="*Street is required"
                    placeholder="Enter your street"
                />

        
                <InputField
                    label="Country"
                    required
                    id="country"
                    type="text"
                    register={register}
                    errors={errors}
                    message="*Country is required"
                    placeholder="Enter your country"
                />

            </div>


    
            <button
                disabled={btnLoader}
                className="mt-6 w-full
                           flex items-center justify-center
                           rounded-md
                           bg-blue-500
                           px-4 py-2.5
                           font-semibold text-white
                           transition-all duration-200
                           hover:bg-blue-600
                           disabled:cursor-not-allowed
                           disabled:opacity-60"
                type="submit"
            >

                {btnLoader ? (

                    <div className="flex items-center justify-center gap-2">
                        <Spinner2 />
                        <span>Loading...</span>
                    </div>

                ) : (

                    <span>Save Address</span>

                )}

            </button>

        </form>
    );
};

export default AddAddressForm;