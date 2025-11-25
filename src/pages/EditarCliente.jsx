import { Form, useNavigate, useLoaderData, redirect, useActionData } from "react-router-dom";
import { obtenerCliente, actualizarCliente } from "../data/clientes"
import Formulario from "../components/Formulario";
import Errores from "../components/Errores";


export async function loader({ params }) {
    const cliente = await obtenerCliente(params.clienteId);

    // Verificamos si viene nulo, indefinido o vacío
    if (Object.keys(cliente).length === 0) {
        throw new Response('', {
            status: 404,
            statusText: 'El Cliente no fue encontrado'
        });
    }

    return cliente;
}

export async function action({request, params}) {
    const formData = await request.formData();

    const datos = Object.fromEntries(formData)

    const email = formData.get('email')

    // Validación de los datos que se envian en el formulario
    const errores = []
    if (Object.values(datos).includes('')) {
        errores.push('Todos los campos son obligatorios ');
    }

    // Formato para el email
    let regex = new RegExp("([!#-'*+/-9=?A-Z^-~-]+(\.[!#-'*+/-9=?A-Z^-~-]+)*|\"\(\[\]!#-[^-~ \t]|(\\[\t -~]))+\")@([!#-'*+/-9=?A-Z^-~-]+(\.[!#-'*+/-9=?A-Z^-~-]+)*|\[[\t -Z^-~]*])");

    if (!regex.test(email)) {
        errores.push('El email no es valido');
    }


    // Retornar datos si hay errores
    if (Object.keys(errores).length) {
        // console.log('Si hay errores');
        return errores
    }

    // Actualizar cliente params.clienteId => viene desde la URL de main.jsx
    await actualizarCliente(params.clienteId, datos);
    // Usar redirect en loader o actions
    return redirect('/');
}

function EditarCliente() {
    const navigate = useNavigate();
    // Retornar la parte del loader
    const cliente = useLoaderData();
    // Retornar el action
    const errores = useActionData();
    return (
        <>
            <h1 className="font-black text-4xl text-blue-900">Editar cliente</h1>
            <p>A continuación podrás modificar los datos de los clientes</p>

            {/* Boton de volver usar Navigate*/}
            <div className="flex justify-end">
                <button
                    className="bg-blue-800 text-white px-3 py-1 font-bold uppercase"
                    onClick={() => navigate('/')}
                >
                    volver
                </button>
            </div>

            <div className='bg-white shadow rounded-md md:w-3/4 mx-auto px-5 py-10 mt-20'>

                {/* Mostrar errores con los mendajes del componente errores */}
                {errores?.length && errores.map((error, i) => <Errores key={i}>{error}</Errores>)}

                {/* Form => viene con la libreria de react-router-dom */}
                {/* noValidate => Asegurarse que todo se cumpla */}
                <Form
                    method='POST'
                    noValidate
                >
                    <Formulario
                        cliente={cliente}
                    />
                    <input
                        type="submit"
                        className='mt-5 w-full bg-blue-800 p-3 uppercase font-bold text-white text-lg'
                        value='Actualizar Cliente'
                    />
                </Form>
            </div>
        </>
    )
}

export default EditarCliente