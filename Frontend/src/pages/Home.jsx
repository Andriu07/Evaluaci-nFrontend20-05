// Home.jsx muestra la pantalla principal del usuario una vez que ya está autenticado.
// También se asegura de que la página no esté disponible si no existe token.
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import Nav from '../components/Nav' // Componente de navegación que se muestra cuando el usuario está logueado.

const Home = () => {
  const navigate = useNavigate() // Hook de react-router para redirigir programáticamente.
  const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
  // El usuario puede haber elegido guardar la sesión en localStorage o sessionStorage.
  const user = localStorage.getItem('fakestore_user') || sessionStorage.getItem('fakestore_user') 

  useEffect(() => {
    // Si no hay token, redirige al login.
    if (!token) {
      navigate('/')
    }
  }, [navigate, token])

  const handleLogout = () => {
    // Borra todos los datos de sesión del almacenamiento local y de sesión.
    localStorage.removeItem('fakestore_token')
    localStorage.removeItem('fakestore_user')
    localStorage.removeItem('fakestore_email')
    sessionStorage.removeItem('fakestore_token')
    sessionStorage.removeItem('fakestore_user')
    sessionStorage.removeItem('fakestore_email')
    navigate('/') // Redirige al login después de cerrar sesión.
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {token && <Nav />} 
      <div className="flex flex-col items-center justify-center flex-grow">
        <header className="">
          <h1 className="text-4xl font-bold text-black-600">
            Bienvenido {user ? ` ${user}` : ''}!
          </h1>
          <h2>¡Te damos la bienvenida al panel de control!</h2>
          <p className="mt-4 text-gray-700">Gestiona tus operaciones, analiza datos en tiempo real y optimiza tus procesos desde un solo lugar.  
            Utiliza el menú lateral para navegar por los diferentes módulos del sistema.</p>
            <hr className='border-slate-100 my-4'/>
            <ul className='space-y-4 list-disc pl-5 text-slate-700'>
              <li className='marker:text-emerald-800'><strong className='text-slate-900'>Monitoreo Continuo:</strong>Inormación actualizada al instante</li>
              <li className='marker:text-emerald-800'><strong className='text-slate-900'>Reportes y Análisis:</strong>Visualiza el rendimineto de tus módulos fácilmente</li>
              <li className='marker:text-emerald-800'><strong className='text-slate-900'>Seguridad Garantizada:</strong>Tus datos estan protegidos en todo momento</li>
            </ul>
        </header>
        <main className="mt-8">
          <button onClick={handleLogout} className="px-6 py-3 text-white bg-emerald-900 rounded-lg hover:bg-emerald-600">
            Cerrar Sesión
          </button>
        </main>
      </div>
    </div>
  )
}

export default Home
