import { useLoaderData } from "react-router-dom"
import Cliente from "../components/Cliente";
import { obtenerClientes } from '../data/clientes'

export function loader() {
    // Cargar o mostar info de un componente o API Siempre retorna algo (Esto viene desde .env (Variable de entorno creada))
    // console.log(import.meta.env)

    const clientes = obtenerClientes()

    return clientes
}

const Index = () => {

    // Cargar lo de la funcion loader aqui 
    const clientes = useLoaderData()
    // Poder iterar sobre los clientes


    return (
        <>
            <h1 className="font-black text-4xl text-blue-900">Clientes</h1>
            <p>Administra tus clientes</p>
            {clientes.length ? (
                <table className="w-full bg-white shadow mt-5 table-auto">
                    <thead className="bg-blue-800 text-white">
                        <tr>
                            <th className="p-2">Cliente</th>
                            <th className="p-2">Contacto</th>
                            <th className="p-2">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Esto se movio a un componente */}
                        {clientes.map(cliente => (
                            <Cliente
                                cliente={cliente}
                                key={cliente.id}
                            />
                        ))}
                    </tbody>
                </table>
            ) : (
                <p className='text-center mt-10'>No hay clientes Aún</p>
            )}
        </>
    )
}

export default Index