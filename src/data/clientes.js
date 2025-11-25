export async function obtenerClientes() {
    // Consumir una API (Creada en DB.json)
    // Creacion de variables de entorno archivo .env 
    // const url = 'http://localhost:3000/clientes';

    const respuesta = await fetch(import.meta.env.VITE_API_URL)

    const resultado = respuesta.json()

    // console.log(resultado)
    return resultado
}

export async function obtenerCliente(id) {
    const respuesta = await fetch(`${import.meta.env.VITE_API_URL}/${id}`);

    const resultado = await respuesta.json();

    return resultado;
}


export async function agregarCliente(datos) {
    try {
        const respuesta = await fetch(import.meta.env.VITE_API_URL, {
            // POST => Para agregar nuevo registro
            method: 'POST',
            // Generar nuevos datos en la API
            body: JSON.stringify(datos),
            // Convertit objeto a un JSON
            headers: {
                'Content-Type': 'application/json'
            }
        })
        await respuesta.json()
    } catch (error) {
        console.log(error);
    }
}
export async function actualizarCliente(id, datos) {
    try {
        const respuesta = await fetch(`${import.meta.env.VITE_API_URL}/${id}`, {
            //  PUT => Actualizar un registro
            method: 'PUT',
            // Generar nuevos datos en la API
            body: JSON.stringify(datos),
            // Convertit objeto a un JSON
            headers: {
                'Content-Type': 'application/json'
            }
        })
        await respuesta.json()
    } catch (error) {
        console.log(error);
    }

}

export async function eliminarCliente(id) {
    try {
        const respuesta = await fetch(`${import.meta.env.VITE_API_URL}/${id}`, {
            //  DELETE => Eliminar un registro
            method: 'DELETE'
        })
        await respuesta.json()
    } catch (error) {
        console.log(error);
    }
}