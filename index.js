import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-800 scroll-smooth">
      {/* HEADER */}
      <header className="flex justify-between items-center p-5 bg-white shadow fixed w-full z-50">
        <h1 className="text-2xl font-bold text-pink-600">Arte27</h1>
        <nav className="space-x-4">
          <a href="#productos" className="hover:text-pink-500">Productos</a>
          <a href="#nosotros" className="hover:text-pink-500">Nosotros</a>
          <a href="#contacto" className="hover:text-pink-500">Contacto</a>
        </nav>
      </header>

      {/* HERO */}
      <motion.section
        className="text-center py-32 bg-gradient-to-r from-pink-500 to-purple-500 text-white"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-4xl font-bold mb-4">Camisetas únicas, hechas con ARTE y cariño  </h2>
        <p className="mb-6">Estilo, comodidad y diseño personalizado para ti.</p>
        <a href="#productos" className="bg-white text-pink-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-pink-100 transition">
          Ver productos
        </a>
      </motion.section>

      {/* PRODUCTOS */}
      <section id="productos" className="py-16 px-5 pt-28">
        <motion.h3
          className="text-3xl font-bold text-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Nuestros productos
        </motion.h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {["producto1.jpg", "producto2.jpg", "producto3.jpg"].map((img, i) => (
            <motion.div
              key={i}
              className="bg-white p-4 shadow rounded-lg"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              <img src={`/images/${img}`} alt={`Producto ${i + 1}`} className="w-full rounded" />
              <h4 className="mt-4 font-bold">Camiseta Arte27 - Diseño {i + 1}</h4>
              <p className="text-pink-600 font-semibold">$15.00</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* NOSOTROS */}
      <motion.section
        id="nosotros"
        className="bg-gray-100 py-16 px-5 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-3xl font-bold mb-4">Sobre nosotros</h3>
        <p className="max-w-2xl mx-auto">
          En Arte27 creemos que cada persona merece una prenda única. 
          Ofrecemos camisetas personalizadas con estampado DTF de alta calidad, 
          combinando creatividad, confort y durabilidad.
        </p>
      </motion.section>

      {/* CONTACTO */}
      <motion.section
        id="contacto"
        className="py-16 px-5 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-3xl font-bold mb-4">Contáctanos</h3>
        <p className="mb-6">Escríbenos y haz tu pedido personalizado.</p>
        <a href="https://wa.me/50300000000" className="bg-green-500 text-white px-6 py-3 rounded-full font-semibold shadow hover:bg-green-600 transition">
          WhatsApp
        </a>
      </motion.section>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-white text-center p-5">
        © 2025 Arte27 - Todos los derechos reservados.
      </footer>
    </div>
  );
}

