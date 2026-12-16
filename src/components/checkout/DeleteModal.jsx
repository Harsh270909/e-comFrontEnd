import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import React from 'react';
import { FaExclamationTriangle, FaTimes } from 'react-icons/fa';
import Spinner2 from '../shared/Spinner2';

const DeleteModal = ({ open, setOpen, title, deleteAddressHandler, loader }) => {
    return (
        <Dialog
            open={open}
            onClose={() => !loader && setOpen(false)}
            className="relative z-50"
        >
            <DialogBackdrop className="fixed inset-0 bg-gray-500/75 transition-opacity" />

            <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                <DialogPanel className="relative w-full max-w-lg rounded-xl bg-white shadow-2xl">

                   
                    <button
                        disabled={loader}
                        onClick={() => setOpen(false)}
                        type="button"
                        className="absolute right-4 top-4 z-10
                                   flex h-9 w-9 items-center justify-center
                                   rounded-full text-slate-500
                                   transition-all duration-200
                                   hover:bg-slate-100 hover:text-slate-800
                                   disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <span className="sr-only">Close</span>
                        <FaTimes className="h-5 w-5" />
                    </button>

                    {/* Content */}
                    <div className="flex items-start gap-4 px-6 pt-6 pb-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100">
                            <FaExclamationTriangle className="h-5 w-5 text-red-600" />
                        </div>

                        <div className="pr-8">
                            <DialogTitle as="h3" className="text-lg font-semibold text-slate-800">
                                {title || "Delete Item"}
                            </DialogTitle>
                            <p className="mt-2 text-sm text-slate-600">
                                Are you sure you want to delete?
                            </p>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-3 px-6 pb-6 pt-2">
                        <button
                            type="button"
                            disabled={loader}
                            onClick={() => setOpen(false)}
                            className="rounded-md border border-slate-300 bg-white
                                       px-4 py-2 text-sm font-semibold text-slate-700
                                       hover:bg-slate-50
                                       disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            disabled={loader}
                            onClick={deleteAddressHandler}
                            className="flex min-w-[90px] items-center justify-center
                                       rounded-md bg-red-600 px-4 py-2
                                       text-sm font-semibold text-white
                                       hover:bg-red-700
                                       disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loader ? <Spinner2 /> : "Delete"}
                        </button>
                    </div>

                </DialogPanel>
            </div>
        </Dialog>
    );
};

export default DeleteModal;