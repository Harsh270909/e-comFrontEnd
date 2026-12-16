import React, { useState } from 'react'
import Spinner from '../../shared/Spinner'
import { DataGrid } from '@mui/x-data-grid'
import DeleteMoadal from '../../shared/DeleteModal'
import { useDispatch, useSelector } from 'react-redux'
import Moadal from '../../shared/Modal'
import { adminCategoryTableColumn } from '../../helper/tableColumn'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FaBoxOpen } from 'react-icons/fa'
import { MdAddShoppingCart } from 'react-icons/md'
import AddCategoryForm from './AddCategoryForm'
import { useCategoryFilter } from '../../../hooks/useCategoryFilter'
import { deleteCategoryFromDashboard } from '../../../store/actions'

const Category = () => {

  const {categories,pagination}=useSelector((state)=>state.products)
  const emptyCategory=!categories || categories?.length===0;
  const {isLoading}=useSelector((state)=>state.errors)
  const [openAddModal,setOpenAddModal]=useState(false);
  const [openUpdateModal,setOpenUpdateModal]=useState(false);
  const [openDeleteModal,setOpenDeleteModal]=useState(false);
  const [selectedCategory,setSelectedCategory]=useState('');
  const [loader,setLoader]=useState(false);
  const [currentPage, setCurrentPage] = useState(pagination?.pageNumber + 1 || 1);
  const dispatch=useDispatch();

  const pathname=useLocation().pathname;
  const [searchParams]=useSearchParams();
  const params=new URLSearchParams(searchParams);
  const navigate=useNavigate();

  useCategoryFilter();

  const tableRecords = categories?.map((category) => ({
    id: category.categoryId,
    categoryId: category.categoryId,
    categoryName: category.categoryName,
  }));

  function handleEdit(category){
    setSelectedCategory(category);
    setOpenUpdateModal(true);
  }

  function handleDelete(category){
    setSelectedCategory(category);
    setOpenDeleteModal(true);
  }

  function handleAdd(){
    setSelectedCategory('');
    setOpenAddModal(true);
  }

  function handlePaginationChange(paginationModel){
    const page=paginationModel.page+1;
    setCurrentPage(page);
    params.set("page",page.toString());
    navigate(`${pathname}?${params}`);
  }

  function onDeleteHandler(){
    dispatch(deleteCategoryFromDashboard(setLoader,selectedCategory,toast,setOpenDeleteModal));
  }

  return (
    <div>
      <div className='pt-6 pb-10 flex justify-end'>
        <button
          onClick={handleAdd}
          className='bg-blue-500 text-white  hover:bg-blue-600  
          font-semibold flex py-2 px-4 items-center gap-2 rounded-md shadow-md 
          transition-all duration-300'
        >
          <MdAddShoppingCart className='text-xl'/>
          Add new category
        </button>
      </div>

      {!emptyCategory && (
        <h1 className='text-slate-800 text-3xl text-center font-bold pb-6 uppercase '>
          All Categories
        </h1>
      )}

      {isLoading ? (
        <Spinner/>
      ) : (
        <>
          {emptyCategory ? (
            <div className='flex flex-col items-center justify-center text-gray-600 py-10'>
              <FaBoxOpen size={50} className='mb-3'/>
              <h2 className='text-2xl font-semibold'>
                No Category created yet
              </h2>
            </div>
          ) : (
            <div className='max-w-full bg-white rounded-lg shadow-lg overflow-hidden'>
              <DataGrid
                className='w-full'
                rows={tableRecords}
                columns={adminCategoryTableColumn(handleEdit,handleDelete)}
                paginationMode='server'
                rowCount={pagination?.totalElements || 0}
                paginationModel={{
                  page: currentPage - 1,
                  pageSize: pagination?.pageSize || 10,
                }}
                onPaginationModelChange={handlePaginationChange}
                pageSizeOptions={[pagination?.pageSize || 10]}
                disableRowSelectionOnClick
                disableColumnResize
                pagination

                sx={{
                  border: 'none',
                  fontSize: '0.95rem',

                  '& .MuiDataGrid-columnHeaders': {
                    backgroundColor: '#1e293b',
                  },
                  '& .MuiDataGrid-columnHeader': {
                    backgroundColor: '#1e293b',
                    color: '#fff',
                    border: 'none',
                  },
                  '& .MuiDataGrid-columnHeaderTitle': {
                    color: '#fff',
                  },
                  '& .MuiDataGrid-columnSeparator': {
                    display: 'none',
                  },

                  '& .MuiDataGrid-cell': {
                    border: 'none',
                    borderBottom: '1px solid #e2e8f0',
                  },

                  '& .MuiDataGrid-row:nth-of-type(even)': {
                    backgroundColor: '#f8fafc',
                  },
                  '& .MuiDataGrid-row:hover': {
                    backgroundColor: '#e0f2fe',
                    transition: 'background-color 0.2s',
                  },

                  '& .MuiDataGrid-footerContainer': {
                    borderTop: '1px solid #e2e8f0',
                  },
                }}
              />
            </div>
          )}
        </>
      )}

      <Moadal
        open={openUpdateModal || openAddModal} 
        setOpen={openUpdateModal ? setOpenUpdateModal : setOpenAddModal} 
        title={openUpdateModal ? "Update Category":"Add new Category"}
      >
        <AddCategoryForm
          setOpen={openUpdateModal ? setOpenUpdateModal : setOpenAddModal}
          category={selectedCategory}
          update={openUpdateModal}
        />
      </Moadal>

      <DeleteMoadal open={openDeleteModal} 
        setOpen={setOpenDeleteModal} 
        title="Are you sure you want to delete ?"
        onDeleteHandler={onDeleteHandler}
        loader={loader}
      />
    </div> 
  )
}

export default Category