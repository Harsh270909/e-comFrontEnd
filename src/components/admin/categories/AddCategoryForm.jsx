import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import {
  createCategoryFromDashboard,
  updateCategoryFromDashboard,
} from '../../../store/actions';

const AddCategoryForm = ({ setOpen, category, update = false }) => {
  const dispatch = useDispatch();
  const [loader, setLoader] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: 'onTouched' });

  useEffect(() => {
    if (update && category) {
      reset({ categoryName: category.categoryName });
    } else {
      reset({ categoryName: '' });
    }
  }, [update, category, reset]);

  const saveHandler = (data) => {
    if (update) {
      const sendData = { id: category.id, categoryName: data.categoryName };
      dispatch(updateCategoryFromDashboard(sendData, toast, reset, setLoader, setOpen));
    } else {
      dispatch(createCategoryFromDashboard(data, toast, reset, setLoader, setOpen));
    }
  };

  return (
    <form onSubmit={handleSubmit(saveHandler)} className='py-5 flex flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <label htmlFor='categoryName' className='font-semibold text-sm text-slate-800'>
          Category Name
        </label>
        <input
          id='categoryName'
          type='text'
          placeholder='Enter category name'
          className='w-full border border-slate-300 outline-none px-3 py-2 rounded-md focus:border-blue-500'
          {...register('categoryName', {
            required: { value: true, message: 'Category name is required' },
            minLength: { value: 3, message: 'Minimum 3 characters required' },
          })}
        />
        {errors.categoryName && (
          <p className='text-sm font-semibold text-red-600'>
            {errors.categoryName.message}
          </p>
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
          {loader ? 'Saving...' : update ? 'Update' : 'Save'}
        </button>
      </div>
    </form>
  );
};

export default AddCategoryForm;