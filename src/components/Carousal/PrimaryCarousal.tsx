// import SimpleImageSlider from "react-simple-image-slider";

import { sliderImageList } from "@/constants/sliderImages";
import ImageSlider from "../Image Slider/ImageSlider";

const PrimaryCarousal = () => {
  // const images = [bgimag, bgimag, bgimag];

  return (
    <div>
      {/* <SimpleImageSlider
        width="100%"
        height="500px"
        images={sliderImageList}
        showBullets={true}
        showNavs={false}
        loop={true}
        autoPlay={true}
        autoPlayDelay={2}
        bgColor="inherit"
        style={{ background: "#fff" }}
      /> */}

      <ImageSlider slides={sliderImageList} autoPlayInterval={1500} />
    </div>
  );
};

export default PrimaryCarousal;

//DELETE
