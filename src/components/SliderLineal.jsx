import "./SliderLineal.css";

function SliderLineal() {

  const imagenes = [
    "/img1.png",
    "/img2.png",
    "/img3.png",
    "/img4.png",
    "/img5.png",
    "/img6.png",
    "/img7.png",
  ];

  return (
    <div className="slider-lineal">
      <div className="slider-track">

        {imagenes.concat(imagenes).map((img, index) => (
          <img key={index} src={img} alt="producto" />
        ))}

      </div>
    </div>
  );
}

export default SliderLineal;