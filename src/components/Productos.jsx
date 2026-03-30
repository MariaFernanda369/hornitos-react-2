export default function Productos() {

  const productos = [
    { img: "/menu1.png", titulo: "LANZAMIENTOS" },
    { img: "/menu2.png", titulo: "PROMOCIONES" },
    { img: "/menu3.png", titulo: "DESAYUNOS" },
    { img: "/menu4.png", titulo: "TARDES SANTAFEREÑAS" },
    { img: "/menu5.png", titulo: "PARA SEGUIR EL DÍA" },
    { img: "/menu6.png", titulo: "ACOMPAÑAMIENTOS" },
    { img: "/menu8.png", titulo: "TORTAS Y PONQUÉS" },
    { img: "/menu11.png", titulo: "REPOSTERÍA" },
  ];

  return (
    <section className="productos">

      <div className="productos-header">
        <h2>MENÚ</h2>
        <div className="linea"></div>
      </div>

      <div className="grid-productos">
        {productos.map((item, index) => (
          <div key={index} className="card-producto">
            <img src={item.img} alt={item.titulo} />

            <div className="overlay">
              <span>{item.titulo}</span>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}