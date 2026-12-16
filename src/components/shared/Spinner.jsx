 import { ClockLoader } from "react-spinners";
function Spinner({text})
{
    return (
   <div className="h-screen flex justify-center items-center">
          <div className="flex flex-col items-center">
        <ClockLoader color="#2563eb" speedMultiplier={2.85} size={100}/>
        <p className="text-slate-800 text-2xl mt-5 ml-[5px] font-extrabold">
            {text ? text : "Please wait...."}
        </p>
        </div>
   </div>
    );
}
export default Spinner;