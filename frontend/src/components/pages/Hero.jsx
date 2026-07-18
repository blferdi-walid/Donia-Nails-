import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

function Hero(deviceType = "desktop") {
const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

  return (
    <div>
      <Carousel
        swipeable={false}
        draggable={false}
        showDots={true}
        responsive={responsive}
        ssr={true}
        infinite={true}
        autoPlay={deviceType !== "mobile" ? true : false}
        autoPlaySpeed={2000}
        keyBoardControl={true}
        customTransition="all .5"
        transitionDuration={500}
        containerClass="carousel-container"
        removeArrowOnDeviceType={["tablet", "mobile"]}
        deviceType={deviceType}
        dotListClass="custom-dot-list-style"
        itemClass="carousel-item-padding-40-px"
      >
        <div className="relative h-[70vh] md:h-[80vh]">
          <img
            className="block h-full w-full    object-cover"
            src="/images/1.jpg"
            alt=""
          />
        </div>
        <div className="relative h-[70vh] md:h-[80vh]">
          <img
            className="block h-full w-full    object-cover"
            src="/images/2.jpg"
            alt=""
          />
        </div>
        <div className="relative h-[70vh] md:h-[80vh]">
          <img
            className="block h-full w-full    object-cover"
            src="/images/3.jpg"
            alt=""
          />
        </div>
      </Carousel>
    </div>
  );
}

export default Hero;
