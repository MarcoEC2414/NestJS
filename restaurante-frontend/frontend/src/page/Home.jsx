import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'
import ChatBot from '../ChatBot/ChatBot.jsx' // <-- Importamos el componente
import entrada from '../assets/entrada.jpeg'
import principal from '../assets/principal.jpg'
import hero from '../assets/hero.jpg'
import tercero from '../assets/tercero.jpeg'
import secundario from '../assets/secundario.jpg'


function Home() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:4000/api/auth/logout', {}, {
        withCredentials: true
      })
      logout()
      navigate('/login')
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="font-sans relative"> {/* Agregamos relative por seguridad */}

      {/* NAVBAR */}
      <nav className="absolute top-0 left-0 w-full z-10 flex justify-between items-center px-10 py-6">
        <h1 className="text-white text-2xl font-bold">CasaFusion</h1>
        <div className="flex items-center gap-6">
          <span className="text-white">Hola, {usuario?.nombre} 👋</span>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition-all text-sm"
          >
            Cerrar sesión
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section
        className="relative h-screen flex flex-col items-center justify-center text-center"
        style={{ backgroundImage: `url(${hero})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <h1 className="text-white text-6xl font-bold">CasaFusion</h1>
          <p className="text-white text-lg max-w-xl">
            Donde la tradición y la innovación se encuentran en cada plato
          </p>
          <button className="bg-red-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-red-700 transition-all mt-2">
            Reservar Mesa
          </button>
        </div>
        <div 
          className="absolute bottom-8 text-white text-2xl animate-bounce cursor-pointer"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          ↓
        </div>
      </section>

      {/* NUESTRA HISTORIA */}
      <section className="bg-amber-50 py-20 px-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-red-800 text-3xl font-bold mb-6">Nuestra Historia</h2>
            <p className="text-gray-700 mb-4">
              CasaFusion nace de la pasión por fusionar sabores tradicionales con técnicas culinarias contemporáneas.
            </p>
            <p className="text-gray-700">
              Nuestro chef ejecutivo combina años de experiencia internacional para ofrecerte una experiencia única.
            </p>
          </div>
          <div className="flex-1">
            <img src={secundario} alt="Restaurante" className="rounded-2xl w-full h-80 object-cover shadow-lg" />
          </div>
        </div>
      </section>

      {/* EXPERIENCIAS CULINARIAS */}
      <section className="bg-amber-100 py-20 px-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-red-800 text-3xl font-bold text-center mb-12">Experiencias Culinarias</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: entrada, titulo: 'Entradas Fusión' },
              { img: principal, titulo: 'Platos Principales' },
              { img: tercero, titulo: 'Platos Especiales' },
          
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md">
                <img src={item.img} alt={item.titulo} className="w-full h-52 object-cover" />
                <div className="p-6">
                  <h3 className="text-red-800 font-bold text-xl mb-2">{item.titulo}</h3>
                  <p className="text-gray-600 text-sm">Sabores que sorprenden y deleitan.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-amber-50 py-16 px-10">
        <div className="max-w-6xl mx-auto border-t border-amber-200 pt-10 text-center text-gray-500 text-sm">
          © 2026 CasaFusion. Todos los derechos reservados.
        </div>
      </footer>

      {/* --- EL CHATBOT --- */}
      {/* Al estar aquí abajo y tener 'fixed' en su código, flotará siempre */}
      <ChatBot usuario={usuario} />

    </div>
  )
}

export default Home