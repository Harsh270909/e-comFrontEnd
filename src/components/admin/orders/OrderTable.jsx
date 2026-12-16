import { DataGrid } from '@mui/x-data-grid';
import { adminOrderTableColumn } from '../../helper/tableColumn';
import { useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Moadal from '../../shared/Modal';
import UpdateOrderForm from './UpdateOrderForm';

const OrderTable = ({ adminOrders, pagination }) => {
  const [currentPage, setCurrentPage] = useState(pagination?.pageNumber + 1 || 1);
  const [selectedItem,setSelectedItem]=useState("");
  const [loader,setLoader]=useState(false);
  const[updateOpenModal,setUpdateOpenModal]=useState(false);
  

  const [searchParams] = useSearchParams();
  const params = new URLSearchParams(searchParams);
  const pathname = useLocation().pathname;
  const navigate = useNavigate(); 


  const tableRecords = adminOrders?.map((item) => ({
    id: item.orderId,
    email: item.email,
    totalAmount: item.totalAmount,
    status: item.orderStatus,                          
    date: item.orderDate,
  }));

  const handlePaginationChange = (paginationModel) => {
    const page = paginationModel.page + 1;              
    setCurrentPage(page);
    params.set("page", page.toString());
    navigate(`${pathname}?${params}`);                
  };



  const handleEdit=(order)=>{
    setSelectedItem(order);
    setUpdateOpenModal(true);
  }
  return (
    <div>
    <div>
      <h1 className='text-slate-800 text-3xl text-center font-bold pb-6 uppercase italic'>
        All Orders
      </h1>
      <div className='max-w-full bg-white rounded-lg shadow-lg overflow-hidden'>
        <DataGrid
          className='w-full'
          rows={tableRecords}
          columns={adminOrderTableColumn(handleEdit)}
          paginationMode='server'
          rowCount={pagination?.totalElements || 0}
          initialState={{
            pagination:{
          paginationModel:{
            page: currentPage - 1,
            pageSize: pagination?.pageSize || 10,
          },
        },
        }}
          onPaginationModelChange={handlePaginationChange}
          
          pageSizeOptions={[pagination?.pageSize || 10]}
          disableRowSelectionOnClick
          disableColumnResize
          pagination

          paginationOptions={{
            showFirstButton:true,
            showLastButton:true,
            hideNextButton:currentPage===pagination?.totalPages,
          }}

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
    </div>

    <Moadal
          open={updateOpenModal}
          setOpen={setUpdateOpenModal}
          title='Update Order Status'
    >
           <UpdateOrderForm
             setOpen={setUpdateOpenModal}
             open={updateOpenModal}
             loader={loader}
             setLoader={setLoader}
             selectedId={selectedItem.id}
             selectedItem={selectedItem}
           />
    </Moadal>
    </div>
  );
};

export default OrderTable;