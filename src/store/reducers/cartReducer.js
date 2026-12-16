const initialState = {
    cart: [],
    totalPrice: 0,
    cartId: null,
};

function cartReducer(state = initialState, action) {

    switch (action.type) {

        case "ADD_CART":
                {
            const productTOAdd = action.payload;
        
            const existingProduct = state.cart.find(
                (item) => (
                    item.productId === productTOAdd.productId
                )
            );
             

            // update the quantity of the existing product in the cart
            if (existingProduct) {

                const updatedCart = state.cart.map(
                    (item) => {

                        if (item.productId === productTOAdd.productId) {
                            return productTOAdd;
                        }
                        else {
                            return item;
                        }
                    }
                );

                return {
                    ...state,
                    cart: updatedCart
                };
            }
 
            else {

                const newCart = [
                    ...state.cart,
                    productTOAdd
                ];

                return {
                    ...state,
                    cart: newCart,

                };
            }
        }
        

        case "REMOVE_CART":
            return {
                ...state,
                cart:state.cart.filter(
                    (item)=>item.productId !==action.payload.productId
                ),
            }

        case "CLEAR_CART":
               return { ...state,
                         cart: [], 
                         totalPrice: 0, 
                         cartId: null 
                        };    

        case "GET_USER_CART_PRODUCTS":
            return{
                  ...state,
                  cart:action.payload,
                  totalPrice:action.totalPrice,
                  cartId:action.cartId,
            };    

        default:
            return state;
    }
}

export default cartReducer;