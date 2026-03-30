export default function Mapa() {
  return (
    <section className="mapa">

      <h2 className="mapa-titulo">Encuéntranos</h2>

      <div className="mapa-container">
        <iframe
          src="https://www.google.com/maps?q=Hornitos%20Bogota&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          loading="lazy"
        ></iframe>
      </div>

    </section>
  );
}