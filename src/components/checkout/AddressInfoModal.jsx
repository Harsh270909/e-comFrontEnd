import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import React from 'react';
import { FaTimes } from 'react-icons/fa';

const AddressInfoModal = ({ open, setOpen, children }) => {
    return (
        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            className="relative z-50"
        >

        
            <DialogBackdrop className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />

        
            <div className="fixed inset-0 flex w-screen items-center justify-center p-4">

                <DialogPanel
                    className="relative w-full max-w-2xl
                               rounded-xl bg-white shadow-2xl"
                >

            
                    <button
                        onClick={() => setOpen(false)}
                        type="button"
                        className="absolute right-4 top-4 z-10
                                   flex h-9 w-9 items-center justify-center
                                   rounded-full text-slate-500
                                   transition-all duration-200
                                   hover:bg-slate-100
                                   hover:text-slate-800"
                    >
                        <FaTimes size={20} />
                    </button>


                    <div className="px-6 py-6 sm:px-8 sm:py-7">
                        {children}
                    </div>

                </DialogPanel>

            </div>

        </Dialog>
    );
};

export default AddressInfoModal;