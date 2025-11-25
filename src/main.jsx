import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Crear rutas con raect-router-dom
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// Colocar en esto todo lo que se repite
import Layout from './components/Layout'
// Colocar todo lo que sea dinamico
import NuevoCliente, { action as nuevoClienteAction } from './pages/NuevoCliente'
// Si el proyecto es gande usar as => Darle alias
import Index, { loader as clientesLoader } from './pages/Index'
// Si hay un error al cargar la pagina
import ErrorPages from './components/ErrorPages'
// Importar ediatr clientes
import EditarCliente, { loader as editarClienteLoader, action as editarClienteAction } from './pages/EditarCliente'
// Importar el action para la eliminación e un cliente
import { action as eliminarClienteAction } from './components/Cliente'
// Mejor definir rutas para evitar el enrredo como en los otros proyectos

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        // El path nos redirige a este y no trae el layout 
        index: true,
        element: <Index />,
        loader: clientesLoader,
        // Mostrar errores de la pagina
        errorElement: <ErrorPages />
      },
      {
        path: '/clientes/nuevo',
        element: <NuevoCliente />,
        action: nuevoClienteAction,
        errorElement: <ErrorPages />
      },
      {
        // Con los dos puntos (:) se puede enviar un dato por URL
        path: '/clientes/:clienteId/editar',
        element: <EditarCliente />,
        loader: editarClienteLoader,
        // Mostrar errores de la pagina
        action: editarClienteAction,
        errorElement: <ErrorPages />
      },
      {
        path: '/clientes/:clienteId/eliminar',
        action: eliminarClienteAction
      }
    ]
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Este espera un propt que se define con createBrowaerRouter */}
    <RouterProvider
      router={router}
    />
  </StrictMode>,
)
