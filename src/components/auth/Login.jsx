
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {AiOutlineLogin} from 'react-icons/ai';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import InputField from '../shared/InputField';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { authenticateSignInUser } from '../../store/actions';
import {toast} from 'react-hot-toast';
import Spinner2 from '../shared/Spinner2';

function Login() {

    const navigate = useNavigate();
    const [loader, setLoader] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const dispatch=useDispatch();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    
    } = useForm({
        mode: "onTouched",
    });

    const loginHandler = async (data) => {
      dispatch(authenticateSignInUser(data,toast,reset,navigate,setLoader));
    };

    return (
        <div className="min-h-[calc(100vh-70px)] flex justify-center items-center">

            <form
                onSubmit={handleSubmit(loginHandler)}
                className="sm:w-[450px] w-[360px] shadow-custom py-8 sm:px-8 px-4 rounded-md"
            >

                <div
                  className="flex flex-col items-center justify-center space-y-4"
                >
                    <AiOutlineLogin className="text-slate-800 text-5xl"/>

                    <h1 className="text-slate-800 text-center font-montserrat lg:text-3xl text-2xl font-bold">
                        Login Here
                    </h1>
                </div>
              <hr className="mt-2 mb-5 text-black"></hr>
              <div className='flex flex-col gap-3'>
                 
                  <InputField 
                    label="UserName"
                    required
                    id="username"
                    type="text"
                    register={register}
                    errors={errors}
                    message="*Username is required"
                    placeholder="Enter Username"
                    />

                  <div className="relative">
                    <InputField 
                    label="Password"
                    required
                    id="password"
                    type={showPassword ? "text" : "password"}
                    register={register}
                    errors={errors}
                    message="*Password is required"
                    placeholder="Enter your Password "
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-[42px] -translate-y-1/2 text-gray-600 cursor-pointer"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>

              </div>

                        <button
                            disabled={loader}
                              className="bg-blue-500 flex items-center justify-center
                                         w-full py-2 hover:bg-blue-700
                                         transition-all duration-100 rounded-sm my-3"
                                         type="submit"
                                         >
                           <span className="font-semibold text-white">
                                 {loader ? (
                                <div className="flex items-center justify-center gap-2">
                                  <Spinner2 />
                                       <span>Loading...</span>
                                        </div>
                                          ) : (
                                               <>Login</>
                                       )}
                            </span>
                        </button>
                       <p className='text-center text-sm text-slate-700 mt-6 '>
                         Don't have an account?
                         <Link className='font-semibold underline hover:text-black'
                            to="/register"
                         >
                               <span className='text-blue-500 '>
                                      SignUp
                               </span>
                        </Link>
                       </p>
            </form>

        </div>
    );
}

export default Login;
