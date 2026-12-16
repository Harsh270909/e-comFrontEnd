import ProductCard from "./shared/ProductCard";

function About() {

    const products = [
        {
            image: "https://images.openai.com/static-rsc-4/6k9UNvSNOHGegNB4dvFmiYP0sKyaxc57t-8azHUH-aAesCqZ_uZZsGKIWmnHZe_e88HoxKDgDtLq2zb-2uJp8qJWdIJfI1dxkc8cl-scoZGkgDz415wv4RFlLCq-sjB5kLwNAqfvQEegiCznopy7W0Ib71yko4R8InDTIofsHeSkbV9wIf0-A0OX33DB2Aj_?purpose=fullsize",
            productName: "iPhone 18 Duo ",
            description:
                "The iPhone 13 Pro Max offers exceptional performance with its A15 Bionic chip, stunning Super Retina XDR display, and advanced camera features for breathtaking photos.",
            
            price: 299900,
            quantity: 4,
        },
        {
            image: "https://images.openai.com/static-rsc-4/3jUmyaMYm8yOQCL4R9W5-5uEyuRNqiEihoOi_CLLgOW5tihIBzTsAhag7lOJrxvDH4KVvoG9x52ZSarGPSN-ojOzyb8wbxMOR3E6AHhbd8hwvLjY99p2_NmvBXN-S5rXTzmkBGRc2zzAW2r4ky8Xnv2fNgP0qIhzUEQL-mGnDs0?purpose=inline",
            productName: "Samsung Galaxy S25",
            description:
                "Experience the brilliance of the Samsung Galaxy S21 with its vibrant AMOLED display, powerful camera, and sleek design that fits perfectly in your hand.",
            specialPrice: 74900,
            price: 74999,
            quantity: 4,
        },
        {
            image: "https://images.openai.com/static-rsc-4/EPbWKCmJJsPsdkhzooZ5wmO-Dc782IUELt9XWIO5likLbl5RxTwPcevHGY9-n1VHjJtq9DuZcxpyRxav3gn7GP2xwcNykVPw0pcZWJSCSSulDViLeVnaz_VG5Arr3l_oU92wRZskZg97gootYHAZEEP1pM2Zo_d7cS-1sKW45Ek?purpose=inline",
            productName: "Google Pixel 10",
            description:
                "The Google Pixel 6 boasts cutting-edge AI features, exceptional photo quality, and a stunning display, making it a perfect choice for Android enthusiasts.",
            price: 79999,
            specialPrice:79990 ,
            quantity: 4,
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">

            

            <div className="
                bg-gradient-to-br from-slate-50 via-white to-purple-50
                rounded-2xl
                p-6 md:p-10
                shadow-sm
                mb-14
            ">

              
                <div className="text-center mb-10">

                    <h1 className=" text-slate-800 text-4xl font-bold text-center">
                        About Us
                    </h1>

                    <div className="
                        w-20 h-1
                        bg-gradient-to-r from-purple-600 to-red-500
                        mx-auto
                        mt-3
                        rounded-full
                    "></div>

                    <p className="
                        text-gray-500
                        mt-3
                        text-sm md:text-base
                    ">
                        Simple shopping. Quality products. Happy customers.
                    </p>

                </div>


               
                <div className="
                    flex flex-col
                    lg:flex-row
                    justify-between
                    items-center
                    gap-10
                    mb-4
                ">

                   
                    <div className="
                        w-full
                        md:w-1/2
                        text-center
                        md:text-left
                    ">

                        <p className="
                            text-lg
                            text-gray-700
                            leading-8
                            mb-6
                        ">
                            Welcome to <span className="font-bold text-slate-800">
                                E-Shop
                            </span>,
                            your trusted online shopping destination.
                            We offer quality products at affordable prices
                            with a simple, secure, and convenient shopping
                            experience.
                        </p>


                        
                        <div className="
                            flex
                            flex-wrap
                            justify-center
                            md:justify-start
                            gap-3
                        ">

                            <span className="
                                px-4 py-2
                                rounded-full
                                bg-purple-100
                                text-purple-700
                                font-medium
                                text-sm
                                hover:bg-purple-200
                                transition
                            ">
                                🛍️ Shop Easily
                            </span>

                            <span className="
                                px-4 py-2
                                rounded-full
                                bg-blue-100
                                text-blue-700
                                font-medium
                                text-sm
                                hover:bg-blue-200
                                transition
                            ">
                                🔒 Shop Securely
                            </span>

                            <span className="
                                px-4 py-2
                                rounded-full
                                bg-red-100
                                text-red-600
                                font-medium
                                text-sm
                                hover:bg-red-200
                                transition
                            ">
                                ❤️ Shop Confidently
                            </span>

                        </div>

                    </div>


                    {/* Image */}
                    <div className="
                        w-full
                        md:w-1/2
                        mb-6
                        md:mb-0
                        relative
                        group
                    ">

                        {/* Glow */}
                        <div className="
                            absolute
                            -inset-1
                            bg-gradient-to-r
                            from-purple-500
                            to-red-500
                            rounded-xl
                            blur
                            opacity-20
                            group-hover:opacity-40
                            transition
                            duration-500
                        "></div>

                        <img
                            src="https://images.openai.com/static-rsc-4/k6Ejj5mwD7Huj5RODyTRIJvgp_y4ZsC_o5tvLKVMyA9Hn-X_MCfp5bHbXYHhHetrvVMbof0bqIvS9cbxA7boYxFRNw_laE2vUJFB4jWS0EiLXGWdJS-_1tudj1HPsLKzw8tfgIKVACR19kWHUdUUguuYrKW_ZM2nkf7jyByoxd_tNlOlPp-BI7gZpptkL5wT?purpose=fullsize"
                            alt="About Us"
                            className="
                                relative
                                w-full
                                h-auto
                                rounded-lg
                                shadow-lg
                                transform
                                transition-transform
                                duration-300
                                hover:scale-105
                            "
                        />

                    </div>

                </div>

            </div>


           

            <div className="py-7 space-y-8">

               
                <div className="text-center">

                    <h1 className="
                        text-slate-800
                        text-4xl
                        font-bold
                        text-center
                    ">
                        Our Products
                    </h1>

                    <div className="
                        w-20 h-1
                        bg-gradient-to-r
                        from-purple-600
                        to-red-500
                        mx-auto
                        mt-3
                        rounded-full
                    "></div>

                    <p className="
                        text-gray-500
                        mt-3
                        text-sm md:text-base
                    ">
                        Explore some of our popular products
                    </p>

                </div>


                {/* Products */}
                <div className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    lg:grid-cols-3
                    gap-6
                ">

                    {
                        products.map((product, index) => (
                            <div
                                key={index}
                                className="
                                    transform
                                    transition-all
                                    duration-300
                                    hover:-translate-y-2
                                "
                            >
                                <ProductCard
                                    product={product}
                                    about
                                />
                            </div>
                        ))
                    }

                </div>

            </div>

        </div>
    );
}

export default About;