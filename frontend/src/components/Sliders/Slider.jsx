import { useState } from "react";
import "./Slider.css";
import SliderItem from "./slideritem";

const slides = [
  {
    title: "SUMMER 2022",
    heading: "Save up to 70%",
    image: "/public/img/slider/slider1.jpg",
  },
  {
    title: "NEW SEASON",
    heading: "Fresh styles arrived",
    image: "/public/img/slider/slider2.jpg",
  },
  {
    title: "SPECIAL OFFER",
    heading: "Best sellers on sale",
    image: "/public/img/slider/slider3.jpg",
  },
];

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const plusSlide = (direction) => {
    setCurrentSlide((prevSlide) => {
      if (prevSlide + direction < 0) {
        return slides.length - 1;
      }

      if (prevSlide + direction >= slides.length) {
        return 0;
      }

      return prevSlide + direction;
    });
  };

  return (
    <section className="slider">
      <div className="slider-elements">
        <SliderItem slide={slides[currentSlide]} />
        <div className="slider-buttons">
          <button onClick={() => plusSlide(-1)}>
            <i className="bi bi-chevron-left"></i>
          </button>
          <button onClick={() => plusSlide(1)}>
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>
        <div className="slider-dots">
          {slides.map((slide, index) => (
            <button
              className={`slider-dot ${currentSlide === index ? "active" : ""}`}
              key={slide.title}
              onClick={() => setCurrentSlide(index)}
            >
              <span></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Slider;
