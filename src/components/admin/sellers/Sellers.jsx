import React, { useState } from 'react'
import { DataGrid } from '@mui/x-data-grid'
import { useSelector } from 'react-redux'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { FaUserPlus, FaBoxOpen } from 'react-icons/fa'
import Spinner from '../../shared/Spinner'
import Moadal from '../../shared/Modal'
import { adminSellerTableColumn } from '../../helper/tableColumn'
import { useSellerFilter } from '../../../hooks/useSellerFilter'
import AddSellerForm from './AddSellerForm'

const Sellers = () => {

  const {sellers,pagination}=useSelector((state)=>state.seller);
  const emptySellers=!sellers || sellers?.length===0;
  const {isLoading}=useSelector((state)=>state.errors)
  const [openAddModal,setOpenAddModal]=useState(false);
  const [currentPage, setCurrentPage] = useState(pagination?.pageNumber + 1 || 1);

  const pathname=useLocation().pathname;
  const [searchParams]=useSearchParams();
  const params=new URLSearchParams(searchParams);
  const navigate=useNavigate();

  useSellerFilter();

  const tableRecords = sellers?.map((seller) => ({
    id: seller.id ?? seller.userId,
    username: seller.username ?? seller.userName,
    email: seller.email,
  }));

  function handlePaginationChange(paginationModel){
    const page=paginationModel.page+1;
    setCurrentPage(page);
    params.set("page",page.toString());
    navigate(`${pathname}?${params}`);
  }

  return (
    <div>
      <div className='pt-6 pb-10 flex justify-end'>
        <button
          onClick={()=>setOpenAddModal(true)}
          className='bg-blue-500 text-white hover:bg-blue-600
          font-semibold flex py-2 px-4 items-center gap-2 rounded-md shadow-md
          transition-all duration-300'
        >
          <FaUserPlus className='text-xl'/>
          Add Seller
        </button>
      </div>

      {!emptySellers && (
        <h1 className='text-slate-800 text-3xl text-center font-bold pb-6 uppercase'>
          All Sellers
        </h1>
      )}

      {isLoading ? (
        <Spinner/>
      ) : (
        <>
          {emptySellers ? (
            <div className='flex flex-col items-center justify-center text-gray-600 py-10'>
              <FaBoxOpen size={50} className='mb-3'/>
              <h2 className='text-2xl font-semibold'>
                No Seller added yet
              </h2>
            </div>
          ) : (
            <div className='max-w-full bg-white rounded-lg shadow-lg overflow-hidden'>
              <DataGrid
                className='w-full'
                rows={tableRecords}
                columns={adminSellerTableColumn()}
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
        open={openAddModal}
        setOpen={setOpenAddModal}
        title="Add new Seller"
      >
        <AddSellerForm setOpen={setOpenAddModal} />
      </Moadal>
    </div>
  )
}

export default Sellers