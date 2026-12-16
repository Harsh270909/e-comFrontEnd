import { FaShoppingCart, FaSignInAlt, FaStore } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { IoIosMenu } from "react-icons/io";
import { Link, useLocation } from "react-router-dom";
import { Badge } from "@mui/material";
import { useState } from "react";
import {useSelector} from "react-redux";
import UserMenu from "../UserMenu";

function Navbar() {
    const path = useLocation().pathname;
    const [navbarOpen, setNavbarOpen] = useState(false);
    const {cart} =useSelector((state)=>state.carts);
    const {user} =useSelector((state)=>state.auth);

    return (
        <div className="h-[70px] bg-slate-900 text-white z-10 flex items-center sticky top-0">

            <div className="lg:px-14 sm:px-8 px-4 w-full flex justify-between items-center">

                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center text-2xl font-bold"
                >
                    <FaStore className="mr-2 text-3xl" />

                    <span className="font-[Poppins]">
                        E-Market 
                    </span>
                </Link>


                {/* Navigation */}
                <ul
                    className={`
                        flex sm:gap-10 gap-4 sm:items-center

                        absolute sm:static
                        left-0 top-[70px]

                        bg-slate-800 sm:bg-transparent
                        text-white

                        sm:w-fit w-full
                        sm:flex-row flex-col

                        px-4 sm:px-0

                        shadow-md sm:shadow-none

                        ${navbarOpen
                            ? "h-fit pb-5 sm:pb-0"
                            : "h-0 overflow-hidden sm:h-fit"
                        }

                        transition-all duration-300
                    `}
                >

                    {/* Home */}
                    <li className="font-[500] transition-all duration-150">
                        <Link
                            to="/"
                            className={
                                path === "/"
                                    ? "text-white opacity-100 font-semibold"
                                    : "text-white opacity-60"
                            }
                            onClick={() => setNavbarOpen(false)}
                        >
                            Home
                        </Link>
                    </li>


                    {/* Products */}
                    <li className="font-[500] transition-all duration-150">
                        <Link
                            to="/products"
                            className={
                                path === "/products"
                                    ? "text-white opacity-100 font-semibold"
                                    : "text-white opacity-60"
                            }
                            onClick={() => setNavbarOpen(false)}
                        >
                            Products
                        </Link>
                    </li>


                    {/* About */}
                    <li className="font-[500] transition-all duration-150">
                        <Link
                            to="/about"
                            className={
                                path === "/about"
                                    ? "text-white opacity-100 font-semibold"
                                    : "text-white opacity-60"
                            }
                            onClick={() => setNavbarOpen(false)}
                        >
                            About
                        </Link>
                    </li>


                    {/* Contact */}
                    <li className="font-[500] transition-all duration-150">
                        <Link
                            to="/contact"
                            className={
                                path === "/contact"
                                    ? "text-white opacity-100 font-semibold"
                                    : "text-white opacity-60"
                            }
                            onClick={() => setNavbarOpen(false)}
                        >
                            Contact
                        </Link>
                    </li>


                    {/* Cart */}
                    <li className="font-[500] transition-all duration-150 pt-1">
                        <Link
                            to="/cart"
                            className={
                                path === "/cart"
                                    ? "text-white opacity-100 font-semibold"
                                    : "text-white opacity-60"
                            }
                            onClick={() => setNavbarOpen(false)}
                        >
                            <Badge
                                showZero
                                badgeContent={cart?.length || 0}
                                color="primary"
                                overlap="circular"
                                anchorOrigin={{
                                    vertical: "top",
                                    horizontal: "right"
                                }}
                                
                            >
                                <FaShoppingCart size={25} />
                            </Badge>
                        </Link>
                    </li>


                    {/* Login */}
                 {user && user.id  ?
                  (
                    <li className="font-[500] transition-all duration-150">
                        <UserMenu/>
                    </li>
                  ):
                  (
                     <li className="font-[500] transition-all duration-150">
                        <Link
                            to="/login"
                            onClick={() => setNavbarOpen(false)}
                            className={`
                                flex items-center space-x-2
                                px-4 py-[6px]

                                bg-blue-500
                                text-white
                                font-semibold
                                rounded-md
                                shadow-lg

                                hover:bg-blue-600

                                transition
                                duration-100
                                ease-in

                                ${path=="/login" ? "border border-white": ""}
                            `}
                          
                        >
                            <FaSignInAlt />
                            <span>Login</span>
                        </Link>
                    </li>
                  )
                 }   
                   

                </ul>


                {/* Mobile Menu Button */}
                <button
                    onClick={() => setNavbarOpen(!navbarOpen)}
                    className="sm:hidden flex items-center"
                >
                    {navbarOpen ? (
                        <RxCross2 className="text-white text-3xl" />
                    ) : (
                        <IoIosMenu className="text-white text-3xl" />
                    )}
                </button>

            </div>

        </div>
    );
}

export default Navbar;