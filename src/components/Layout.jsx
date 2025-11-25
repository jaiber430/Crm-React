import { Outlet, Link, useLocation } from 'react-router-dom'

// {/* Todo lo que este encima de Outlet se va a repetir - Lo interno de Outlet cambia */}
// <Outlet />

function Layout() {

    // useLocation => Datos de la ubicación en la pagina
    const location = useLocation()
    
    return (
        // Estos className ocupan la añtura de la pantalla
        <div className='md: flex md:min-h-screen'>
            <aside className='md:w-1/4 bg-blue-600 px-5 py-10'>
                <h2 className='text-4xl font-black text-center text-white'>
                    CRM clientes
                </h2>
                <nav className='mt-10'>
                    {/* Link de react-router-dom => Como usar href pero evita que recarge la pagina */}
                    <Link
                        className={`${location.pathname === '/' ? 'text-blue-300' : 'text-white'} text-2xl block mt-2 hover:text-blue-300 text-white`}
                        to="/"
                    >Clientes
                    </Link>
                    <Link
                        className={`${location.pathname === '/clientes/nuevo' ? 'text-blue-300' : 'text-white'} text-2xl block mt-2 hover:text-blue-300 text-white`}
                        to="/clientes/nuevo"
                    >Nuevo cliente
                    </Link>
                </nav>
            </aside>
            <main className='md:w-3/4 p-10 md:h-screen overflow-scroll'>
                <Outlet />
            </main>
        </div>
    )
}

export default Layout