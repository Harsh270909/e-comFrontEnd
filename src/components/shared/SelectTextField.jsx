import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { FaCheck } from "react-icons/fa";




function SelectTextField(
    {
        label,select,setSelect,lists
    }
)
 {
    
    return(

        <Listbox value={select} onChange={setSelect}>
           <div className="flex flex-col gap-1 ">
            <label
               className=" font-semibold text-sm text-slate-800"
            >
                {label}
            </label>
              <div className="relative">
                    <ListboxButton className={`relative text-sm  py-2 rounded-md border border-slate-700 w-full cursor-default
                        bg-white text-left text-black sm:text-sm sm:leading-6 px-2
                        `}>
                              <span className="block truncate ps-2">{select?.categoryName}</span>    
                    </ListboxButton>
                    <ListboxOptions
                                transition
                          className="absolute z-10 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                             >
                           {lists.map((category) => (
                       <ListboxOption
                              key={category.categoryId}
                              value={category}
                              className="group relative cursor-default py-2 pl-3 pr-9 text-gray-900 data-[focus]:bg-indigo-600 data-[focus]:text-white"
                        >
                               <span className="block truncate font-normal group-data-[selected]:font-semibold">
                                {category.categoryName}
                              </span>
                              <span className="absolute inset-y-0 right-0 hidden items-center pr-4 text-indigo-600 group-data-[focus]:text-white group-data-[selected]:flex">
                                   <FaCheck className="text-xl" />
                             </span>
                        </ListboxOption>
                             ))}
                  </ListboxOptions>
               </div>
           
             

            
              </div>
        </Listbox>
    );


 }

export default SelectTextField;