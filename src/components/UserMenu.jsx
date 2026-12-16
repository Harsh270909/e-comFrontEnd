import React from "react";
import { Avatar, Menu, MenuItem } from "@mui/material";
import { BiUser } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {FaShoppingCart, FaUserShield} from "react-icons/fa";
import { IoExitOutline} from "react-icons/io5"
import BackDrop from "./BackDrop";
import { logOutUser } from "../store/actions";



const UserMenu = () => {
  const { user } = useSelector((state) => state.auth);
  const isAdmin=user && user?.roles.includes("ROLE_ADMIN");
  const isSeller=user && user?.roles.includes("ROLE_SELLER");


  const [anchorEl, setAnchorEl] = React.useState(null);

  const dispatch=useDispatch();
  const navigate=useNavigate();

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  function logOutHandler(){
    dispatch(logOutUser(navigate));
  }

  return (
    <div className="relative z-30">

      {/* User Avatar */}
      <div
        className="sm:border-[1px] sm:border-slate-400
                   flex flex-row items-center gap-1 rounded-full
                   cursor-pointer hover:shadow-md transition
                   text-slate-700"
        onClick={handleClick}
      >
        <Avatar>
          {user?.username?.charAt(0).toUpperCase()}
        </Avatar>
      </div>

      {/* User Menu */}
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
          sx: {
            width: "250px",
          },
        }}
      >

        {/* Profile */}
        <Link to="/profile">
          <MenuItem
            className="flex gap-2"
            onClick={handleClose}
          >
            <BiUser className="text-xl" />

            <span className="font-bold text-[16px] mt-1">
              {user?.username}
            </span>
          </MenuItem>
        </Link>

        {/* Order */}
       <Link to="/profile/orders">
          <MenuItem
            className="flex gap-2"
            onClick={handleClose}
          >
            <FaShoppingCart className="text-xl" />

            <span className="font-semibold">
                  Order
            </span>
          </MenuItem>
        </Link>


       { (isAdmin || isSeller) &&
         (<Link to={isAdmin ? "/admin" : "/admin/orders"}>
          <MenuItem
            className="flex gap-2"
            onClick={handleClose}
          >
            <FaUserShield className="text-xl" />

            <span className="font-semibold">
                 {isAdmin ? "Admin Panel": "Seller Panel"}
            </span>
          </MenuItem>
        </Link>)}

        {/* Logout */}
        <MenuItem
            className="flex gap-2"
            onClick={logOutHandler}
          >
            <div className="font-semibold w-full flex gap-2 
            items-center px-4 py-1 bg-blue-500 text-white rounded-sm hover:bg-blue-700">
            <IoExitOutline className="text-xl" />

            <span className="font-semibold">
                  LogOut
            </span>
            </div>
          </MenuItem>

      </Menu>
      {
        open && <BackDrop/>
      }
    </div>
  );
};

export default UserMenu;