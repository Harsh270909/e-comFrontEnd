import React, { useState } from 'react';
import {MdAddShoppingCart} from 'react-icons/md';
import { useDispatch, useSelector } from 'react-redux';
import Spinner from '../../shared/Spinner';
import {FaBoxOpen} from 'react-icons/fa'
import { DataGrid } from '@mui/x-data-grid';
import { adminProductTableColumn } from '../../helper/tableColumn';
import { useAdminDashbordProductFilter } from '../../../hooks/useAdminDashbordProductFilter';
import Modal from '../../shared/Modal';
import AddProductForm from './AddProductForm';
import DeleteMoadal from '../../shared/DeleteModal';
import { deleteProductFromAdminDashboard } from '../../../store/actions';
import toast from 'react-hot-toast';
import ImageUploadForm from '../../products/ImageUploadForm';
import ProductViewMoadal from '../../shared/ProductViewModal';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';


const AdminProducts = () => {


  const {products,pagination}=useSelector((state)=>state.products)
  const emptyProduct=!products || products?.length===0;
  const {isLoading,errorMessage}=useSelector((state)=>state.errors);
  const [openUpdateModal,setOpenUpdateModal]=useState(false);
  const [selectedProduct,setSelectedProduct]=useState('');
  const [openAddModal,setOpenAddModal]=useState(false);
  const [openDeleteModal,setOpenDeleteModal]=useState(false);
  const [openProductViewModal,setOpenProductViewModal]=useState(false);
  const dispatch=useDispatch();
  const {user}=useSelector((state)=>state.auth);
  const isAdmin=user && user?.roles?.includes("ROLE_ADMIN");
  const [loader,setLoader]=useState(false);
  const [openImageUploadModal,setOpenImageUploadModal]=useState(false);
   const [currentPage, setCurrentPage] = useState(pagination?.pageNumber + 1 || 1);

   const pathname=useLocation().pathname;
   const [searchParams]=useSearchParams();
   const params=new URLSearchParams(searchParams);
   const navigate=useNavigate();


  
   useAdminDashbordProductFilter();



   const tableRecords = products?.map((item) => ({
    id: item.productId,
    productName: item.productName,
    description: item.description,
    discount: item.discount,                          
    image: item.image,
    price: item.price,
    quantity: item.quantity,
    specialPrice: item.specialPrice,
  }));

  

  function handleEdit(product){
    setSelectedProduct(product);
    setOpenUpdateModal(true);
  }


  function handleImageUpload(product){
      setSelectedProduct(product);
      setOpenImageUploadModal(true);
  }


  function handleDelete(product){
       setSelectedProduct(product);
       setOpenDeleteModal(true);
  }


  function handleProductView(product){
     setSelectedProduct(product);
     setOpenProductViewModal(true);
  }

  function handlePaginationChange(paginationModal){
          const page=paginationModal.page+1;
          setCurrentPage(page);
          params.set("page",page.toString());
          navigate(`${pathname}?${params}`);
  }

  const onDeleteHandler=()=>{
       dispatch(deleteProductFromAdminDashboard(setLoader,selectedProduct,toast,setOpenDeleteModal,isAdmin));
  } 

  
  return (
    <div>
          <div className='pt-6 pb-10 flex justify-end'>
                <button
                onClick={()=>setOpenAddModal(true)}
                 className='bg-blue-500 text-white  hover:bg-blue-600  
                 font-semibold flex py-2 px-4 items-center gap-2 rounded-md shadow-md 
                 transition-all duration-300'
                >
                         <MdAddShoppingCart className='text-xl'/>
                         Add Product
                </button>
          </div>

          {!emptyProduct && 
          (
            <h1 className='text-slate-800 text-3xl text-center font-bold pb-6 uppercase '>
              All Products
            </h1>
             )}
            {isLoading ? 
            (
               <Spinner/>
            ):
            (
              <>
                {emptyProduct ? 
                (
                   <div className='flex flex-col items-center justify-center text-gray-600 py-10'>
                       <FaBoxOpen size={50} className='mb-3'/>
                       <h2 className='text-2xl font-semibold'>
                           No Product created yet
                       </h2>
                   </div>
                ):
                (
                  <div className='max-w-full bg-white rounded-lg shadow-lg overflow-hidden'>
                        <DataGrid
                                className='w-full'
                                rows={tableRecords}
                                columns={adminProductTableColumn(handleEdit,handleDelete,handleImageUpload,handleProductView)}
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
                )
                }
              </>
            )
            }

            <Modal
             open={openUpdateModal || openAddModal} 
             setOpen={openUpdateModal ? setOpenUpdateModal : setOpenAddModal} 
             title={openUpdateModal ? "UpdateProduct":"Add new Product"}
             >
                     <AddProductForm  
                     setOpen={openUpdateModal ? setOpenUpdateModal : setOpenAddModal} 
                     product={selectedProduct} update={openUpdateModal}  
                     />     
            </Modal>


            <Modal
             open={openImageUploadModal} 
             setOpen={setOpenImageUploadModal} 
             title={"Add Product Image"}
             >
                     <ImageUploadForm  
                     setOpen={setOpenImageUploadModal} 
                     product={selectedProduct}  
                     />     
            </Modal>


            <DeleteMoadal open={openDeleteModal} 
            setOpen={setOpenDeleteModal} 
            title="Are you sure you want to delete ?"
            onDeleteHandler={onDeleteHandler}
            loader={loader}
            />
            
            <ProductViewMoadal 
            open={openProductViewModal}
            setOpen={setOpenProductViewModal}
            selectedProduct={selectedProduct}
             isAvailable={selectedProduct.quantity > 0 ? true: false }
            />
    </div> 
  )
}

export default AdminProducts