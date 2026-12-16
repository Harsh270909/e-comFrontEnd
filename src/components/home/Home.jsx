import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaExclamationTriangle } from "react-icons/fa";

import HeroBanner from "./HeroBanner";
import ProductCard from "../shared/ProductCard";
import Spinner from "../shared/Spinner";

import { fetchProducts } from "../../store/actions";


function Home() {
    const dispatch = useDispatch();

    // Products state
    const { products } = useSelector((state) => state.products);

    // Loading and error state
    const { isLoading, errorMessage } = useSelector(
        (state) => state.errors
    );

    // Fetch products when Home component loads
    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);


    return (
        <div className="lg:px-14 sm:px-8 px-4">

            {/* Hero Banner */}
            <div className="py-6">
                <HeroBanner />
            </div>


            {/* Products Section */}
            <div className="py-5">

                {/* Products Heading */}
                <div className="flex flex-col justify-center items-center space-y-2">

                    <h1 className="text-slate-800 text-4xl font-bold">
                        Products
                    </h1>

                    <span className="text-slate-700">
                        Discover our handpicked selection of top-rated
                        items just for you!
                    </span>

                </div>


                {/* Loading / Error / Products */}
                {isLoading ? (

                    // Loading
                    <div>
                        <Spinner />
                    </div>

                ) : errorMessage ? (

                    // Error
                    <div className="flex justify-center items-center h-[200px]">

                        <FaExclamationTriangle
                            className="text-slate-800 text-3xl mr-2"
                        />

                        <span className="text-slate-800 text-lg font-medium">
                            {errorMessage}
                        </span>

                    </div>

                ) : (

                    // Products
                    <div className="pb-6 pt-14 grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-y-6 gap-x-6">

                        {products?.slice(0, 6).map((product) => (

                            <ProductCard
                                key={product.productId}
                                product={product}
                            />

                        ))}

                    </div>
                )}

            </div>

        </div>
    );
}


export default Home;