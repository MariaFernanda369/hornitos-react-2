export default function Navbar() {
  return (
    <header className="header">
      <div className="container">

        {/* Logo */}
        <img src="/logo.png" alt="Hornitos" className="logo" />

        {/* Menú */}
        <nav className="menu">
          <a href="#">Menú</a>
          <a href="#">Pedidos Programados</a>
          <a href="#">Visítanos</a>
          <a href="#">Contáctanos</a>

        </nav>

        {/* Buscador */}
        <input
          type="text"
          placeholder="¿Tengo antojos de...?"
          className="search"
        />

      </div>
    </header>
  );
}