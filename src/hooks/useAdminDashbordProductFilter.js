import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { adminDashboardProductsAction } from "../store/actions";

export const useAdminDashbordProductFilter=()=>
{
    const[searchParams]=useSearchParams();
     const dispatch=useDispatch();
     const {user}=useSelector((state)=>state.auth);
            const isAdmin=user && user?.roles?.includes("ROLE_ADMIN");
     

     // logic we get the parameters from the url and to construct a query string for backend 
     useEffect(()=>{
             const params=new URLSearchParams();
             
             const currentPage=searchParams.get("page")
             ? Number(searchParams.get("page"))
             : 1;

             params.set("pageNumber",currentPage-1);

             const queryString=params.toString();
             dispatch(adminDashboardProductsAction(queryString,isAdmin));

     },[dispatch,searchParams])
};