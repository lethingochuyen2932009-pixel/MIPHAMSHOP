import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

export default function SimpleSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <Slider {...settings}>
      <div>
      <Image src="/2.jpg" alt="Product 1" width={600} height={300} />
      </div>
      <div>
      <Image src="/3.jpg" alt="Product 1" width={600} height={300} />
      </div>
      <div>
      <Image src="/4.jpg" alt="Product 1" width={600} height={300} />
      </div>
      <div>
      <Image src="/5.jpg" alt="Product 1" width={600} height={300} />
      </div>
      <div>
      <Image src="/6.jpg" alt="Product 1" width={600} height={300} />

      </div>
      <div>
      <Image src="/7.jpg" alt="Product 1" width={600} height={300} />
      </div>
    </Slider>
  );
}
