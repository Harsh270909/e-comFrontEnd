import { HiOutlineTrash } from 'react-icons/hi';
import SetQuantity from "./SetQuantity";
import { useDispatch } from "react-redux";
import { increaseCartQuantity, decreaseCartQuantity ,removeFromCart} from "../../store/actions";
import { toast } from "react-hot-toast";
import {formatPrice} from "../../utils/formatPrice";
import TruncateText from "../../utils/TruncateText";

function ItemContent({ productName, productId, quantity, image, price, discount, specialPrice, cartId, description }) {

    const dispatch = useDispatch();

    // same object dono handlers me use hoga (cartId bhi isme hai)
    const cartItems = {
        image,
        productName,
        productId,
        price,
        discount,
        specialPrice,
        cartId,
        description
    };

    function handleQuantityIncrease() {
        dispatch(increaseCartQuantity(cartItems, toast, quantity));
    }

    function handleQuantityDecrease() {
        if (quantity > 1) {
            dispatch(decreaseCartQuantity(cartItems, quantity - 1));
        }
    }

    function removeItemFromCart()
    {
          dispatch(removeFromCart(cartItems,toast));
    }

    return (
        <div className="grid md:grid-cols-5 grid-cols-4 md:text-md 
                         text-sm gap-4 items-center border-[1px] border-slate-200 rounded-md
                         lg:px-4 py-4 p-2">

            <div className="md:col-span-2 justify-self-start flex flex-col gap-2">

                <div className="flex md:flex-row flex-col lg:gap-4 sm:gap-3 gap-0 items-start">
                    <h3 className="lg:text-[17px] yexy-sm font-semibold text-slate-600 ">
                        {<TruncateText text={productName} charLimit={20} />}
                    </h3>
                </div>

                <div className="md:w-36 sm:w-24 w-12">
                    <img src={image}
                        alt={productName}
                        className="md:h-36 sm:h-24 h-12 w-full object-cover rounded-md"
                    />

                    <div className="flex items-start gap-5 mt-3">
                        <button
                            onClick={() => {removeItemFromCart(cartItems)}}
                            className="flex items-center font-semibold space-x-2 
                                        px-4 py-1 text-xs border border-rose-600 text-rose-600 rounded-md
                                        hover:bg-red-50 transition-colors duration-200"
                        >
                            <HiOutlineTrash size={16} className="text-rose-600" />
                            Remove
                        </button>
                    </div>
                </div>

            </div>

            <div className="justify-self-center lg:text-[17px] text-sm text-slate-600 font-semibold">
                {formatPrice(Number(specialPrice))}
            </div>

            <div className="justify-self-center ">
                <SetQuantity
                    quantity={quantity}
                    cardCounter={true}
                    handleQuantityIncrease={handleQuantityIncrease}
                    handleQuantityDecrease={handleQuantityDecrease}
                />
            </div>

            <div className="justify-self-center lg:text-[17px] text-sm text-blue-500 font-semibold">
                {formatPrice(Number(quantity) * Number(specialPrice))}
            </div>

        </div>
    );
}

export default ItemContent;