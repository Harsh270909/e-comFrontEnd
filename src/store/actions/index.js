import api from '../../api/api';
import toast from "react-hot-toast";

// Save current cart to localStorage (used by all cart actions)
const persistCart = (getState) => {
    localStorage.setItem(
        "cartItems",
        JSON.stringify(getState().carts.cart)
    );
};

export const fetchProducts = (queryString) => async (dispatch) => {
    try {
        dispatch({ type: "IS_FETCHING" });

        const { data } = await api.get(`/public/products?${queryString}`);

        dispatch({
            type: "FETCH_PRODUCTS",
            payload: data.content,
            pageNumber: data.pageNumber,
            pageSize: data.pageSize,
            totalElements: data.totalElements,
            totalPages: data.totalPages,
            lastPage: data.lastPage
        });

        dispatch({ type: "IS_SUCCESS" });
    }
    catch (error) {
        console.log(error);

        dispatch({
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to fetch products"
        });
    }
};


export const fetchCategories = (queryString) => async (dispatch) => {
    try {
        dispatch({ type: "CATEGORY_LOADER" });

        // queryString is optional now
        const url = queryString
            ? `/public/categories?${queryString}`
            : `/public/categories`;

        const { data } = await api.get(url);

        dispatch({
            type: "FETCH_CATEGORIES",
            payload: data.content,
            pageNumber: data.pageNumber,
            pageSize: data.pageSize,
            totalElements: data.totalElements,
            totalPages: data.totalPages,
            lastPage: data.lastPage
        });

        // FIX: was IS_ERROR, which turned on the error state after success
        dispatch({ type: "IS_SUCCESS" });
    }
    catch (error) {
        console.log(error);

        dispatch({
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to fetch category"
        });
    }
};


export const addToCart = (data, choosequantity = 1, toast) =>
    (dispatch, getState) => {

        // find the product
        const { products } = getState().products;

        const getProduct = products.find(
            (item) => item.productId === data.productId
        );

        // FIX: products can be empty after a page refresh -> avoid crash
        if (!getProduct) {
            toast.error("Unable to verify stock. Please reload products.");
            return;
        }

        // check stock
        const isQuantityExist = getProduct.quantity >= choosequantity;

        if (isQuantityExist) {
            dispatch({
                type: "ADD_CART",
                payload: {
                    ...data,
                    quantity: choosequantity
                }
            });

            toast.success(`${data?.productName} added to the cart`);
            persistCart(getState);
        }
        else {
            toast.error("Out of Stock");
        }
    };


export const increaseCartQuantity =
    (data, toast, currentQuantity) =>
        (dispatch, getState) => {

            const { products } = getState().products;

            const getProduct = products.find(
                (item) => item.productId === data.productId
            );

            // after refresh products are empty, so avoid crash
            if (!getProduct) {
                toast.error("Unable to verify stock. Please reload products.");
                return;
            }

            const newQuantity = currentQuantity + 1;

            if (getProduct.quantity >= newQuantity) {
                dispatch({
                    type: "ADD_CART",
                    payload: {
                        ...data,
                        quantity: newQuantity
                    }
                });

                persistCart(getState);
            } else {
                toast.error("Out of Stock");
            }
        };


export const decreaseCartQuantity = (data, newQuantity) => (dispatch, getState) => {

    // FIX: never allow quantity below 1 (use removeFromCart to delete the item)
    if (newQuantity < 1) {
        return;
    }

    dispatch({
        type: "ADD_CART",
        payload: {
            ...data,
            quantity: newQuantity
        }
    });

    persistCart(getState);
};


export const removeFromCart = (data, toast) => (dispatch, getState) => {
    dispatch({
        type: "REMOVE_CART",
        payload: data
    });

    toast.success(`${data.productName} removed from the cart`);
    persistCart(getState);
};



export const authenticateSignInUser=(sendData,toast,reset,navigate,setLoader)=> 
    async(dispatch)=>
        {
              try{
                   setLoader(true);
                   const{data}=await api.post("/auth/signin",sendData);
                   dispatch({type:"LOGIN_USER",payload:data});
                   localStorage.setItem("auth",JSON.stringify(data));
                   reset();
                   toast.success("Login Success");
                   navigate("/");
              }
              catch(error)
              {
                     console.log(error);
                     toast.error(error?.response?.data?.message || "Internal Server Error")
              }
              finally{
                setLoader(false);
              }
 
        }


export const registerNewUser=(sendData,toast,reset,navigate,setLoader)=> 
    async(dispatch)=>
        {
              try{
                   setLoader(true);
                   const{data}=await api.post("/auth/signup",sendData);
                   reset();
                   toast.success(data ?.message || "User Register Successfully");
                   navigate("/login");
              }
              catch(error)
              {
                     console.log(error);
                     toast.error(error?.response?.data?.message ||error?.response?.data?.password  || "Internal Server Error");
              }
              finally{
                setLoader(false);
              }
 
        }

        

export const logOutUser=(navigate)=>(dispatch)=>{

    dispatch({type:"LOG_OUT"});   
    dispatch(clearCart());       

    localStorage.removeItem("auth");
    navigate("/login");
};


export const addUserAddress=( data,toast,addressId,setOpenAddressModal)=>
    async (dispatch,getState)=>
        {
            // const {user}=getState().auth;

            dispatch({type:"BUTTON_LOADER"});

            try{

                if(addressId){
                       await api.put(`/addresses/${addressId}`,data);
                       toast.success("address updated successfully");
                }
                else{
                    const response=await api.post("/addresses",data);
                 toast.success("address saved successfully");
                    
                }
                
                    dispatch({type:"IS_SUCCESS"});
                    dispatch(getUserAddresses());

            }
            catch(error){
                      console.log(error);
                     toast.error(error?.response?.data?.message ||error?.response?.data?.password  || "Internal Server Error");
                      dispatch({type:"IS_ERROR",payload:null});

            }
            finally{
                setOpenAddressModal(false);
            }

        }


 export const getUserAddresses = () => async (dispatch,getState) => {
    try {
        dispatch({ type: "IS_FETCHING" });

       
    
        const { data } = await api.get(`/users/addresses`);

        dispatch({ type: "USER_ADDRESSES",payload:data});
        dispatch({ type: "IS_SUCCESS" });
              
    }
    catch (error) {
        console.log(error);
        dispatch({ 
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to save address" });
    }
};


export const selectedUserCheckOutAddress=(address) =>{
  
    return{
        type:"SELECT_CHECKOUT_ADDRESS",
        payload:address,
}
};



export const deleteUserAddress= (toast,addressId,setOpenDeleteModal)=> 
   async (dispatch,getState)=>{

        try{
            dispatch({type:"BUTTON_LOADER"});
             await api.delete(`/addresses/${addressId}`);
            toast.success("address deleted successfully");
              dispatch({type:"IS_SUCCESS"});
              dispatch(getUserAddresses());
              dispatch(clearCheckoutAddress());

        }
        catch(error){
            console.log(error);
            dispatch({ 
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to delete address" });

        }
        finally{
            setOpenDeleteModal(false);
        }

}


export const clearCheckoutAddress=()=>{
       return{
        type:"REMOVE_CHECKOUT_ADDRESS",
       }
}
export const addPaymentMethod=(method)=>{
       return{
        type:"ADD_PAYMENT_METHOD",
        payload:method,
       }
}


export const createUserCart=(sendCartItems)=>async(dispatch,getState)=>{

    try{
        dispatch({type:"IS_FETCHING"});
        await api.post("/cart/create",sendCartItems);
        await dispatch(getUserCart());

    }
      catch(error){
            console.log(error);
            dispatch({ 
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to create cart items" });

        }
};


export const getUserCart=()=>async(dispatch,getState)=>{

    try{
        dispatch({type:"IS_FETCHING"});
        const{data}=await api.get("/carts/user/cart");
        dispatch({
            type:"GET_USER_CART_PRODUCTS",
            payload:data.products,
            totalPrice:data.totalPrice,
            cartId:data.cartId,
        })
       localStorage.setItem("cartItems",JSON.stringify(getState().carts.cart));
       dispatch({type:"IS_SUCCESS"}); 
    }
      catch(error){
            console.log(error);
            dispatch({ 
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to fetch cart items" });

        }
};

export const clearCart = () => (dispatch) => {
    dispatch({ type: "CLEAR_CART" });
    localStorage.removeItem("cartItems");
};



export const analyticsAction=()=>async(dispatch,getState)=>{
  
    try{
              dispatch({type:"IS_FETCHING"});
              const {data}=await api.get('/admin/app/analytics');
              dispatch({type:"FETCH_ANALYTICS"
                          , payload:data,
              });
              dispatch({type:"IS_SUCCESS"});
    }
    catch(error)
    {
           dispatch({
            type:"IS_ERROR",
            payload:error?.response?.data?.message || "Failed to fetch data",
           })
    }
} 

export const getOrdersForDashboard = (queryString,isAdmin) => async (dispatch) => {
    try {
        dispatch({ type: "IS_FETCHING" });
         

        const endpoint=isAdmin ? "/admin/orders":"/seller/orders";
        const { data } = await api.get(`${endpoint}?${queryString}`);

        dispatch({
            type: "GET_ADMIN_ORDERS",
            payload: data.content,
            pageNumber: data.pageNumber,
            pageSize: data.pageSize,
            totalElements: data.totalElements,
            totalPages: data.totalPages,
            lastPage: data.lastPage
        });

        dispatch({ type: "IS_SUCCESS" });
    }
    catch (error) {
        console.log(error);

        dispatch({
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to fetch Orders data"
        });
    }
};





export const updateOrderStatusFromDashboard=(orderId,orderStatus,toast,setLoader,isAdmin)=>async(dispatch,getState)=>{
    
    try{
         setLoader(true);
           const endpoint=isAdmin ? "/admin/orders":"/seller/orders";
         const { data } = await api.put(`${endpoint}/${orderId}/status`, { status: orderStatus });
         toast.success(data?.message||"Status Updated SuccessFully");
         await dispatch(getOrdersForDashboard("", isAdmin));
         dispatch({ type: "IS_SUCCESS" });
    }
      catch(error){
                      console.log(error);
                     toast.error(error?.response?.data?.message ||error?.response?.data?.password  || "Internal Server Error");
                      dispatch({type:"IS_ERROR",payload:null});

            }
            finally{
                setLoader(false);
            }

} 

export const adminDashboardProductsAction=(queryString,isAdmin)=>async(dispatch)=>{
    
    try {
        dispatch({ type: "IS_FETCHING" });
           const endpoint=isAdmin ? "/admin/products":"/seller/products";
        const { data } = await api.get(`${endpoint}?${queryString}`);

        dispatch({
            type: "FETCH_PRODUCTS",
            payload: data.content,
            pageNumber: data.pageNumber,
            pageSize: data.pageSize,
            totalElements: data.totalElements,
            totalPages: data.totalPages,
            lastPage: data.lastPage
        });

        dispatch({ type: "IS_SUCCESS" });
    }
    catch (error) {
        console.log(error);

        dispatch({
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to fetch products"
        });
    }

}
export const updateAdminDashboardProduct=
           (sendData,toast,reset,setLoader,setOpen,isAdmin)=>async(dispatch)=>{
        
            try{
                setLoader(true);
                const endpoint=isAdmin ? "/admin/products":"/seller/products";
                const {data}=await api.put(`${endpoint}/${sendData.id}`,sendData);
                toast.success("product updated successfully");
                reset();
                setLoader(false);
                setOpen(false);
             await dispatch(adminDashboardProductsAction("",isAdmin));

            }
             catch (error) {
               toast.error(error?.response?.data.description || "Product updation failed");

        dispatch({
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to fetch products"
        });
    }
};


export const deleteProductFromAdminDashboard= (setLoader,product,toast,setOpenDeleteModal,isAdmin)=> 
   async (dispatch,getState)=>{
              let productId=product.id;
        try{
            setLoader(true);
            const endpoint=isAdmin ? "/admin/products":"/seller/products";
             await api.delete(`${endpoint}/${productId}`);
            toast.success(product.productName +"deleted successfully");
              setLoader(false);
              setOpenDeleteModal(false);
             await dispatch(adminDashboardProductsAction("",isAdmin));
              

        }
        catch(error){
            console.log(error);
            dispatch({ 
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to delete"+ product.productName });

        }
    

}


export const addNewProductFromDashboard=
            (sendData,toast,reset,setLoader,setOpen,isAdmin)=>async(dispatch,getState)=>{
               
                try{
                  setLoader(true);
                  const endPoint= isAdmin ? "/admin" : "/seller";
                  await api.post(`${endPoint}/categories/${sendData.categoryId}/product`,sendData);
                  toast.success("Product created successfully");
                  reset();
                  setLoader(false);
                  setOpen(false);
                  await dispatch(adminDashboardProductsAction("",isAdmin));
                }
                catch(error){
                         console.log(error);
                         toast.error(error?.response?.data?.description || "Product can't be added");
                }
            }


export const addProductImageAdmin=(formData,product,toast,setLoader,setOpen,isAdmin)=> async(dispatch)=>{
          let productId = product.id ?? product.productId;
    try{
        setLoader(true);
        const endpoint=isAdmin ? "/admin/products":"/seller/products";
        await api.put(`${endpoint}/${productId}/image`,formData);
        toast.success(product.productName+"image is updated successfully");
        setLoader(false);
        setOpen(false);
        await dispatch(adminDashboardProductsAction("",isAdmin)); 
    }
            catch(error){
        
            toast.error("Failed to update image of "+ product.productName );

        }
    
}


export const createCategoryFromDashboard =
  (sendData, toast, reset, setLoader, setOpen) => async (dispatch) => {
    try {
      setLoader(true);
      await api.post("/public/categories", sendData);
      toast.success("Category created successfully");
      reset();
      setOpen(false);
      await dispatch(fetchCategories());
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.categoryName ||
        error?.response?.data?.message ||
        "Category can't be added"
      );
    } finally {
      setLoader(false);
    }
  };


export const updateCategoryFromDashboard =
  (sendData, toast, reset, setLoader, setOpen) => async (dispatch) => {
    try {
      setLoader(true);
      await api.put(`/admin/categories/${sendData.id}`, {
        categoryName: sendData.categoryName,
      });
      toast.success("Category updated successfully");
      reset();
      setOpen(false);
      await dispatch(fetchCategories());
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.categoryName ||
        error?.response?.data?.message ||
        "Category updation failed"
      );
    } finally {
      setLoader(false);
    }
  };


export const deleteCategoryFromDashboard =
  (setLoader, category, toast, setOpenDeleteModal) => async (dispatch) => {
    try {
      setLoader(true);
      await api.delete(`/admin/categories/${category.id}`);
      toast.success(category.categoryName + " deleted successfully");
      setOpenDeleteModal(false);
      await dispatch(fetchCategories());
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Failed to delete " + category.categoryName);
    } finally {
      setLoader(false);
    }
  };


  export const fetchSellers = (queryString) => async (dispatch) => {
  try {
    dispatch({ type: "IS_FETCHING" });

    const url = queryString
      ? `/auth/sellers?${queryString}`
      : `/auth/sellers`;

    const { data } = await api.get(url);

    dispatch({
      type: "FETCH_SELLERS",
      payload: data.content,
      pageNumber: data.pageNumber,
      pageSize: data.pageSize,
      totalElements: data.totalElements,
      totalPages: data.totalPages,
      lastPage: data.lastPage,
    });

    dispatch({ type: "IS_SUCCESS" });
  } catch (error) {
    console.log(error);
    dispatch({
      type: "IS_ERROR",
      payload: error?.response?.data?.message || "Failed to fetch sellers",
    });
  }
};


export const addNewSellerFromDashboard =
  (sendData, toast, reset, setLoader, setOpen) => async (dispatch) => {
    try {
      setLoader(true);
      await api.post("/auth/signup", { ...sendData, role: ["seller"] });
      toast.success("Seller added successfully");
      reset();
      setOpen(false);
      await dispatch(fetchSellers());
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.message ||
        error?.response?.data?.password ||
        "Failed to add seller"
      );
    } finally {
      setLoader(false);
    }
  };