// // import bgimag from "@/assets/offer.png";
// import SimpleImageSlider from "react-simple-image-slider";
import ImageSlider from "./ImageSlider";
import { sliderImageList } from "@/constants/sliderImages";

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

       <ImageSlider
        images={sliderImageList}
        autoPlay={true}
        autoPlayInterval={1500}
        dots={true}
        navigation={false}
      />
    </div>
  );
};

export default PrimaryCarousal;
