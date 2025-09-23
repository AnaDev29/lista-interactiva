import { useEffect, useState, useCallback } from 'react'
import { useAuth } from './context/AuthContext'
import SearchInput from './componentes/Searchinoput'
import UserCard from './componentes/UserCard'
import axios from 'axios'
import ReactModal from 'react-modal'

 
export default function App() {

  const [usuarios, setUsuarios] = useState([])
  const [modalAbierto, setModalAbierto] = useState(false)
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null)
  const [filtrados, setFiltrados] = useState([])
  const [cargando, setCargando] = useState(false)
  const API_URL = 'http://localhost:3001'

  
  const { logout } = useAuth()
 
  const obtenerUsuarios = async () => {
    try {
      const response = await axios.get(`${API_URL}/usuarios`)
 
      setUsuarios(response.data)
      setFiltrados(response.data)
    } catch (error) {
      console.error('Error al obtener usuarios:', error.message)
    }
  }
 
  useEffect(() => {
    obtenerUsuarios()
  }, [])
 
  const filtrarUsuarios = useCallback(
    (query) => {
      setCargando(true)
      setTimeout(() => {
        const q = query.trim().toLowerCase()
        const resultados = usuarios.filter((usuario) =>
          [
            usuario.nombre,
            usuario.apellidos,
            usuario.intereses,
            usuario.perfil,
            usuario.correo,
          ].some((campo) => String(campo).toLowerCase().includes(q))
        )
        setFiltrados(resultados)
        setCargando(false)
      }, 2000)
    },
    [usuarios]
  )
 
  const abrirModal = (usuario) => {
    setUsuarioSeleccionado(usuario)
    setModalAbierto(true)
    
  }
 
  const cerrarModal = () => {
    setModalAbierto(false)
    setUsuarioSeleccionado(null)
  }
 
  return (
  <div className="min-h-screen p-4 relative" style={{ background: 'linear-gradient(135deg, #FDEFF4 0%, #E0E7FF 100%)' }}>
      <h1 className="text-2xl font-bold mb-4 text-center">
        Buscador interactivo
      </h1>
  <button className='absolute top-6 right-8 bg-pink-400 text-white px-5 py-2 rounded-full shadow hover:bg-pink-200 hover:text-pink-700 font-semibold transition-colors duration-200 z-50' onClick={logout}>Log Out</button>
      <div className="max-w-md mx-auto mb-6">
        <SearchInput onSearch={filtrarUsuarios} />
      </div>
      {cargando ? (
        <div className="flex justify-center items-center h-32">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-t-green-200 border-b-green-200 border-l-transparent border-r-transparent"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {Array.isArray(filtrados) &&
            filtrados.map((usuario) => (
              <UserCard
                onClick={() => abrirModal(usuario)}
                key={usuario.id}
                usuario={usuario}
              />
            ))}
        </div>
      )}

      <ReactModal
        isOpen={modalAbierto}
        onRequestClose={cerrarModal}
        className="bg-white p-6 rounded shadow-lg max-w-md mx-auto mt-20 outline-none"
      >
        {usuarioSeleccionado && (
          <div className="text-center">
            <img
              className="w-24 h-24 object-cover rounded-full mx-auto mb-2"
              src={usuarioSeleccionado.foto}
              alt={usuarioSeleccionado.nombre}
            />
            <h2 className="text-xl font-bold mb-4">
              {usuarioSeleccionado.nombre} {usuarioSeleccionado.apellidos}
            </h2>
            <p>
              <strong>Ocupación:</strong> {usuarioSeleccionado.ocupacion}
            </p>
            <p>
              <strong>Perfil:</strong> {usuarioSeleccionado.perfil}
            </p>
            <p>
              <strong>Correo:</strong> {usuarioSeleccionado.correo}
            </p>
            <p>
              <strong>Intereses:</strong> {usuarioSeleccionado.intereses}
            </p>
            <button
              onClick={cerrarModal}
              className="mt-4 px-4 py-2 bg-green-200 text-[#8E4585] rounded-full hover:bg-green-300 font-semibold transition-colors duration-200"
            >
              Cerrar
            </button>
          </div>
        )}
      </ReactModal>
    </div>
  )
}