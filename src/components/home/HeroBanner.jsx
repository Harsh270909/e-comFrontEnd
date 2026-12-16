import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import {
  Pagination,
  Autoplay,
  Navigation,
  EffectFade,
} from "swiper/modules";

import { bannerLists } from "../../utils";
import { Link } from "react-router-dom";

const colors = [
  "bg-banner-color1",
  "bg-banner-color2",
  "bg-banner-color3",
];

function HeroBanner() {
  return (
    <div className="py-2 rounded-md w-full">
      <Swiper
        slidesPerView={1}
        spaceBetween={0}
        loop={true}
        grabCursor={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[
          Pagination,
          Autoplay,
          Navigation,
          EffectFade,
        ]}
        className="
          [&_.swiper-button-prev]:text-white
          [&_.swiper-button-next]:text-white

          [&_.swiper-button-prev]:left-2
          [&_.swiper-button-next]:right-2

          sm:[&_.swiper-button-prev]:left-4
          sm:[&_.swiper-button-next]:right-4
        "
      >
        {bannerLists.map((item, index) => (
          <SwiperSlide key={item.id}>
            <div
              className={`
                ${colors[index]}
                rounded-md
                w-full
                min-h-[500px]
                sm:min-h-[400px]
                md:min-h-[450px]
                lg:h-[500px]
              `}
            >

              {/* Main Container */}
              <div
                className="
                  min-h-[500px]
                  sm:min-h-[400px]
                  md:min-h-[450px]
                  lg:h-[500px]

                  flex
                  flex-col
                  sm:flex-row

                  items-center
                  justify-center
                  sm:justify-between

                  gap-4
                  sm:gap-6
                  md:gap-10

                  px-14
                  sm:px-16
                  md:px-20
                  lg:px-24

                  py-8
                  sm:py-6
                "
              >

                {/* TEXT SECTION */}
                <div
                  className="
                    text-white
                    w-full
                    sm:w-1/2
                    max-w-xl

                    text-center
                    sm:text-left

                    flex
                    flex-col
                    items-center
                    sm:items-start
                  "
                >
                  <p className="text-sm sm:text-base md:text-lg font-medium">
                    {item.title}
                  </p>

                  <h2
                    className="
                      text-2xl
                      sm:text-3xl
                      md:text-4xl
                      lg:text-5xl

                      font-bold
                      mt-2
                      leading-tight
                    "
                  >
                    {item.subtitle}
                  </h2>

                  <p
                    className="
                      text-sm
                      sm:text-base
                      md:text-lg
                      mt-3
                      sm:mt-4
                      leading-relaxed
                      max-w-md
                    "
                  >
                    {item.description}
                  </p>

                  <Link to="/products">
                    <button
                      className="
                        mt-5
                        sm:mt-6

                        bg-white
                        text-black

                        px-5
                        sm:px-6

                        py-2
                        sm:py-3

                        rounded-md
                        font-semibold

                        text-sm
                        sm:text-base

                        hover:bg-gray-200
                        transition
                      "
                    >
                      Shop Now
                    </button>
                  </Link>
                </div>

                {/* IMAGE SECTION */}
                <div
                  className="
                    w-full
                    sm:w-1/2

                    flex
                    justify-center
                    items-center
                  "
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="
                      w-52
                      h-52

                      sm:w-64
                      sm:h-64

                      md:w-80
                      md:h-80

                      lg:w-[400px]
                      lg:h-[400px]

                      object-contain
                    "
                  />
                </div>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default HeroBanner;