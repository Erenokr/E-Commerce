const SliderItem = ({ slide }) => {
  return (
     <div className="slider-item fade">
        <div className="slider-image">
          <img src={slide.image} className="img-fluid" alt=""/>
        </div>
        <div className="container">
          <p className="slider-title">{slide.title}</p>
          <h2 className="slider-heading">{slide.heading}</h2>
          <a href="#" className="btn btn-lg btn-primary">Explore Now</a>
        </div>
      </div>
  );
};

export default SliderItem;
