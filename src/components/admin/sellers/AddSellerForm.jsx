import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { addNewSellerFromDashboard } from '../../../store/actions';

const inputClass =
  'w-full border border-slate-300 outline-none px-3 py-2 rounded-md focus:border-blue-500';

const AddSellerForm = ({ setOpen }) => {
  const dispatch = useDispatch();
  const [loader, setLoader] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: 'onTouched' });

  const saveHandler = (data) => {
    dispatch(addNewSellerFromDashboard(data, toast, reset, setLoader, setOpen));
  };

  return (
    <form onSubmit={handleSubmit(saveHandler)} className='py-5 flex flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <label className='font-semibold text-sm text-slate-800'>Username</label>
        <input
          type='text'
          placeholder='Enter username'
          className={inputClass}
          {...register('username', {
            required: 'Username is required',
            minLength: { value: 3, message: 'Minimum 3 characters required' },
          })}
        />
        {errors.username && (
          <p className='text-sm font-semibold text-red-600'>{errors.username.message}</p>
        )}
      </div>

      <div className='flex flex-col gap-1'>
        <label className='font-semibold text-sm text-slate-800'>Email</label>
        <input
          type='email'
          placeholder='seller@example.com'
          className={inputClass}
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Enter a valid email',
            },
          })}
        />
        {errors.email && (
          <p className='text-sm font-semibold text-red-600'>{errors.email.message}</p>
        )}
      </div>

      <div className='flex flex-col gap-1'>
        <label className='font-semibold text-sm text-slate-800'>Password</label>
        <input
          type='password'
          placeholder='Enter password'
          className={inputClass}
          {...register('password', {
            required: 'Password is required',
            minLength: { value: 6, message: 'Minimum 6 characters required' },
          })}
        />
        {errors.password && (
          <p className='text-sm font-semibold text-red-600'>{errors.password.message}</p>
        )}
      </div>

      <div className='flex justify-between items-center pt-2'>
        <button
          type='button'
          onClick={() => setOpen(false)}
          className='border border-slate-400 text-slate-700 px-4 py-2 rounded-md hover:bg-slate-100 transition duration-300'
        >
          Cancel
        </button>
        <button
          type='submit'
          disabled={loader}
          className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition duration-300 disabled:opacity-60'
        >
          {loader ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  );
};

export default AddSellerForm;