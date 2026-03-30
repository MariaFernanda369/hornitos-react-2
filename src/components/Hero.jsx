export default function Hero() {
  return (
    <section className="h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://www.hornitos.co/wp-content/uploads/2023/05/banner-home.jpg')",
      }}
    >
      <div className="bg-black/40 p-10 text-center text-white">
        <h1 className="text-5xl font-bold mb-4">
          Bienvenidos a Hornitos
        </h1>

        <p className="text-lg">
          Tradición y sabor en cada momento
        </p>
      </div>
    </section>
  );
}