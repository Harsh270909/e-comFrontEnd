import { MdArrowBack, MdShoppingCart } from "react-icons/md";
import { Link } from "react-router-dom";

function CartEmpty() {
    return (
        <div className="
            flex flex-col items-center justify-center px-4 py-8 text-center
            min-h-[calc(100vh-64px)]
            sm:min-h-[calc(100vh-72px)]
            lg:min-h-[calc(100vh-80px)]
        ">

            <div className="flex flex-col items-center">
                <MdShoppingCart
                    className="mb-4 text-slate-500 w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20"
                />

                <div className="text-2xl sm:text-3xl font-bold text-slate-700">
                    Your Cart is empty
                </div>

                <div className="text-base sm:text-lg text-slate-500 mt-2">
                    Add some products to get started
                </div>
            </div>

            <div className="mt-6">
                <Link
                    to="/"
                    className="flex gap-2 items-center text-blue-500 hover:text-blue-600 transition"
                >
                    <MdArrowBack size={24} />
                    <span className="font-medium">
                        Start Shopping
                    </span>
                </Link>
            </div>

        </div>
    );
}

export default CartEmpty;