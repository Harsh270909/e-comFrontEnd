import {Dialog,DialogBackdrop,DialogPanel,DialogTitle} from "@headlessui/react";
import {FaExclamationTriangle,FaTimes} from "react-icons/fa";

function DeleteMoadal({open,setOpen,title,onDeleteHandler,loader}) {

  return (
    <>
     <Dialog open={open} onClose={()=>setOpen(false)} className="relative z-10">

      <DialogBackdrop transition 
      className="fixed inset-0 bg-gray-500/75 transition-opacity duration-500 ease-in-out data-[closed]:opacity-0"/>
            
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                 <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
                     <DialogPanel
                        transition
                        className="relative w-full transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all duration-500 ease-in-out data-[closed]:translate-y-4 data-[closed]:opacity-0 sm:my-8 sm:max-w-md sm:p-6"
                     >
                        
                        <button
                            type="button"
                            onClick={()=>setOpen(false)}
                            className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
                        >
                            <FaTimes className="text-lg" />
                        </button>

                        <div className="sm:flex sm:items-start">
                            <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:size-10">
                                <FaExclamationTriangle className="text-xl text-red-600" />
                            </div>

                            <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                                <DialogTitle as="h3" className="text-base font-semibold text-gray-900">
                                    {title || "Are you sure you want to delete?"}
                                </DialogTitle>
                                <div className="mt-2">
                                    <p className="text-sm text-gray-500">
                                        This action cannot be undone. Once deleted, the data will be permanently removed.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                            <button
                                type="button"
                                disabled={loader}
                                onClick={onDeleteHandler}
                                className="inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60 sm:ml-3 sm:w-auto"
                            >
                                {loader ? "Deleting..." : "Delete"}
                            </button>
                            <button
                                type="button"
                                disabled={loader}
                                onClick={()=>setOpen(false)}
                                className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                            >
                                Cancel
                            </button>
                        </div>
                     </DialogPanel>
                 </div>
            </div>

       
    </Dialog>
    </>
      );
}

export default DeleteMoadal;