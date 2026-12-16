import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import ProductViewMoadal from "./ProductViewModal";
import TruncateText from "../../utils/TruncateText";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/actions";
import toast from "react-hot-toast";

function ProductCard({ product, about }) {

   const productId=product.productId;
    const productName = product.productName;
    const image = product.image;
    const description = product.description;
    const quantity = product.quantity;
    const price = product.price;
    const specialPrice = product.specialPrice;

    const [openProductViewMoadal, setOpenProductViewMoadal] = useState(false);
    const [selectedViewProduct, setSelectedViewProduct] = useState("");
    const dispatch=useDispatch();

    const btnLoader = false;

    const isAvailable = quantity && Number(quantity) > 0;

    function handleProductView(product) {
        if (!about) {
            setSelectedViewProduct(product);
            setOpenProductViewMoadal(true);
        }
    }

    function addToCartHandler(cartItems)
    {
         dispatch(addToCart(cartItems,1,toast));
    }

    return (
        <div className="border rounded-lg shadow-xl overflow-hidden transition-shadow duration-300">

            {/* Image */}
            <div
                onClick={() => handleProductView(product)}
                className="w-full overflow-hidden aspect-[3/2]"
            >
                <img
                    className="w-full h-full cursor-pointer transition-transform
                    duration-300 transform hover:scale-105"
                    src={image}
                    alt={productName}
                />
            </div>

            {/* Content */}
            <div className="p-4">

                {/* Product Name */}
                <h2
                    onClick={() => handleProductView(product)}
                    className="text-lg font-semibold mb-2 cursor-pointer"
                >
                    <TruncateText
                        text={productName}
                        charLimit={50}
                    />
                </h2>

                {/* Description */}
                <div className="min-h-20 max-h-20">
                    <p className="text-gray-600 text-sm">
                        <TruncateText
                            text={description}
                            charLimit={80}
                        />
                    </p>
                </div>

                {/* Price + Cart */}
                {!about && (
                    <div className="flex items-center justify-between">

                        {/* Price */}
                        {specialPrice ? (
                            <div className="flex flex-col">

                                <span className="text-gray-400 line-through">
                                    ${Number(price).toFixed(2)}
                                </span>

                                <span className="text-xl font-bold text-slate-700">
                                    ${Number(specialPrice).toFixed(2)}
                                </span>

                            </div>
                        ) : (
                            <span className="text-xl font-bold text-slate-700">
                                ${Number(price).toFixed(2)}
                            </span>
                        )}

                        {/* Cart Button */}
                        <button
                            disabled={!isAvailable || btnLoader}
                            onClick={() => addToCartHandler(product)}
                            className={`
                                bg-blue-500
                                ${isAvailable
                                    ? "opacity-100 hover:bg-blue-600"
                                    : "opacity-70"
                                }
                                text-white py-2 px-3 rounded-lg
                                items-center
                                transition-colors duration-300
                                w-36 flex justify-center
                            `}
                        >
                            <FaShoppingCart className="mr-2" />

                            {isAvailable
                                ? "Add to Cart"
                                : "Stock Out"
                            }
                        </button>

                    </div>
                )}

            </div>

            {/* Product Modal */}
            <ProductViewMoadal
                open={openProductViewMoadal}
                setOpen={setOpenProductViewMoadal}
                selectedProduct={selectedViewProduct}
                isAvailable={isAvailable}
            />

        </div>
    );
}

export default ProductCard;