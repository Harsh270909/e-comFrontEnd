 import { FaEdit, FaEye, FaImage, FaTrashAlt } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
 
 export const adminProductTableColumn=(handleEdit,handleDelete,handleImageUpload,handleProductView) => [
  { 
     sortable:false,
     disableColumnMenu:true,
     field :"id",
     headerName:"Id",
     flex:0.5,
     minWidth:100,
     align:"center",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Product Id</span>
   },
  {
     sortable:false,
     disableColumnMenu:true,
     field :"productName",
     headerName:"Product Name",
     flex:1,
     minWidth:180,
     align:"center",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Product Name</span>
  },
 
  {
     sortable:false,
     disableColumnMenu:true,
     field :"price",
     headerName:"Price",
     flex:0.6,
     minWidth:120,
     align:"center",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Price</span>
  },
  {
     sortable:false,
     disableColumnMenu:true,
     field :"quantity",
     headerName:"Quantity",
     flex:0.6,
     minWidth:120,
     align:"center",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Quantity</span>
  },
   {
     sortable:false,
     disableColumnMenu:true,
     field :"specialPrice",
     headerName:"Price",
     flex:0.7,
     minWidth:130,
     align:"center",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Special Price</span>
  },
   {
     sortable:false,
     disableColumnMenu:true,
     field :"description",
     headerName:"Description",
     flex:1,
     minWidth:180,
     align:"center",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Description</span>
  },
   {
     sortable:false,
     disableColumnMenu:true,
     field :"image",
     headerName:"Image",
     flex:0.6,
     minWidth:120,
     align:"center",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Image</span>
  },

  {
     sortable:false,
     field :"action",
     headerName:"Action",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     flex:1.5,
     minWidth:420,
     renderHeader:(params)=><span className='text-center'>Action</span>,
     renderCell:(params)=>{
             return (
               <div className='flex justify-center items-center space-x-2 h-full pt-2'>
                    <button 
                    className='flex items-center bg-green-500 text-white px-4 h-9 rounded-md hover:bg-green-600 transition duration-300'
                    onClick={() => handleImageUpload(params.row)}
                    >
                              <FaImage className='mr-2' />
                              <span>Image</span>
                    </button>
                    <button 
                    className='flex items-center bg-blue-500 text-white px-4 h-9 rounded-md hover:bg-blue-600 transition duration-300'
                    onClick={() => handleEdit(params.row)}
                    >
                              <FaEdit className='mr-2' />
                              <span>Edit</span>
                    </button>
                    <button 
                    className='flex items-center bg-red-500 text-white px-4 h-9 rounded-md hover:bg-red-600 transition duration-300'
                    onClick={() => handleDelete(params.row)}
                    >
                              <FaTrashAlt className='mr-2' />
                              <span>Delete</span>
                    </button>
                    <button 
                    className='flex items-center bg-orange-500 text-white px-4 h-9 rounded-md hover:bg-orange-600 transition duration-300'
                    onClick={() => handleProductView(params.row)}
                    >
                              <FaEye className='mr-2' />
                              <span>View</span>
                    </button>
               </div>
             );
     }
  },
];


export const adminOrderTableColumn=(handleEdit) => [
 { 
     sortable:false,
     disableColumnMenu:true,
     field :"id",
     headerName:"orderId",
     minWidth:180,
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Order Id</span>
   },
  {
     sortable:false,
     disableColumnMenu:true,
     field :"email",
     headerName:"Email",
     minWidth:250,
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Email</span>
  },
  {
     sortable:true,
     disableColumnMenu:true,
     field :"totalAmount",
     headerName:"Total Amount",
     minWidth:200,
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Total Amount</span>
  },
  {
     sortable:false,
     disableColumnMenu:true,
     field :"status",
     headerName:"Status",
     minWidth:200,
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Status</span>
  },
  {
     sortable:false,
     disableColumnMenu:true,
     field :"date",
     headerName:"Order Date",
     minWidth:200,
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Order Date</span>
  },
  {
     sortable:false,
     field :"action",
     headerName:"Action",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     width:250,
     renderHeader:(params)=><span className='text-center'>Action</span>,
     renderCell:(params)=>{
             return (
               <div className='flex justify-center items-center space-x-2 h-full pt-2'>
                    <button 
                    className='flex items-center bg-blue-500 text-white px-4 h-9 rounded-md hover:bg-blue-600 transition duration-300'
                    onClick={() => handleEdit(params.row)}
                    >
                              <FaEdit className='mr-2' />
                              <span>Edit</span>
                    </button>
               </div>
             );
     }
  },
];

export const adminCategoryTableColumn=(handleEdit,handleDelete)=>[
      { 
     sortable:false,
     disableColumnMenu:true,
     field :"categoryId",
     headerName:"Category Id",
     flex:0.6,
     minWidth:120,
     align:"center",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Category Id</span>
   },
  {
     sortable:false,
     disableColumnMenu:true,
     field :"categoryName",
     headerName:"Category Name",
     flex:1.2,
     minWidth:200,
     align:"center",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Category Name</span>
  },
  {
     sortable:false,
     field :"action",
     headerName:"Action",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     flex:1,
     minWidth:230,
     renderHeader:(params)=><span className='text-center'>Action</span>,
     renderCell:(params)=>{
             return (
               <div className='flex justify-center items-center space-x-2 h-full pt-2'>
                    <button 
                    className='flex items-center bg-blue-500 text-white px-4 h-9 rounded-md hover:bg-blue-600 transition duration-300'
                    onClick={() => handleEdit(params.row)}
                    >
                              <FaEdit className='mr-2' />
                              <span>Edit</span>
                    </button>
                     <button 
                    className='flex items-center bg-red-500 text-white px-4 h-9 rounded-md hover:bg-red-600 transition duration-300'
                    onClick={() => handleDelete(params.row)}
                    >
                              <FaTrashAlt className='mr-2' />
                              <span>Delete</span>
                    </button>
               </div>
             );
     }
  },

]


export const adminSellerTableColumn=()=>[
  { 
     sortable:false,
     disableColumnMenu:true,
     field :"id",
     headerName:"SellerID",
     flex:0.6,
     minWidth:120,
     align:"center",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>SellerID</span>
  },
  {
     sortable:false,
     disableColumnMenu:true,
     field :"username",
     headerName:"UserName",
     flex:1,
     minWidth:180,
     align:"center",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>UserName</span>
  },
  {
     sortable:false,
     disableColumnMenu:true,
     field :"email",
     headerName:"Email",
     flex:1.4,
     minWidth:240,
     align:"center",
     headerAlign:"center",
     editable:false,
     headerClassName:"text-black font-semibold border",
     cellClassName:"text-slate-700 font-normal border",
     renderHeader:(params)=><span className='text-center'>Email</span>,
     renderCell:(params)=>(
        <div className='flex items-center justify-center gap-2 h-full'>
            <MdOutlineEmail className='text-lg'/>
            <span>{params.value}</span>
        </div>
     )
  },
]