import { selectedUserCheckOutAddress } from "../actions";

  
  
  
  const user = localStorage.getItem("auth") ? JSON.parse(localStorage.getItem("auth")) : null;
  
  
  const initialState={
    user:null,
    address:[],
    selectedUserCheckOutAddress:null,
}


export const authReducer=(state=initialState,action)=>{
   
    switch(action.type)
    {
        case "LOGIN_USER":
            return{...state,user:action.payload};

        case "USER_ADDRESSES":
            return{...state,address:action.payload};    


        case "SELECT_CHECKOUT_ADDRESS":
            return{...state,selectedUserCheckOutAddress:action.payload};    


        case "REMOVE_CHECKOUT_ADDRESS":
            return {...state,selectedUserCheckOutAddress:null};


        case "LOG_OUT":
             return { ...initialState };
            
        default:
             return state; 
             
             
    }
}