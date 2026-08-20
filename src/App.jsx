// Importamos useEffect y useState para manejar estados y efectos en el componente principal
import { useEffect, useState } from "react";

// Importamos los servicios que se comunican con JSON Server
import {
  listarContactos,
  crearContacto,
  eliminarContactoPorId,
} from "./api";

// Importamos los componentes hijos
import FormularioContacto from "./components/FormularioContacto";
import ContactoCard from "./components/ContactoCard";

// Componente principal de la aplicación
function App() {
  // Estado que almacena la lista de contactos obtenidos de la API
  const [contactos, setContactos] = useState([]);

  // Estado que indica si estamos cargando información
  const [cargando, setCargando] = useState(true);

  // Estado para guardar mensajes de error generales
  const [error, setError] = useState("");

  // Cargar contactos al iniciar
  useEffect(() => {
    const cargarContactos = async () => {
      try {
        setCargando(true);
        setError("");

        const data = await listarContactos();
        setContactos(data);
      } catch (error) {
        console.error("Error al cargar contactos:", error);

        setError(
          "No se pudieron cargar los contactos. Verifica que el servidor esté encendido e intenta de nuevo."
        );
      } finally {
        setCargando(false);
      }
    };

    cargarContactos();
  }, []);

  // Función para agregar un contacto
  const onAgregarContacto = async (nuevoContacto) => {
    try {
      setError("");

      const creado = await crearContacto(nuevoContacto);

      setContactos((prev) => [...prev, creado]);
    } catch (error) {
      console.error("Error al crear contacto:", error);

      setError(
        "No se pudo guardar el contacto. Verifica tu conexión o el estado del servidor e intenta nuevamente."
      );

      throw error;
    }
  };

  // Función para eliminar un contacto
  const onEliminarContacto = async (id) => {
    try {
      setError("");

      await eliminarContactoPorId(id);

      setContactos((prev) => prev.filter((c) => c.id !== id));
    } catch (error) {
      console.error("Error al eliminar contacto:", error);

      setError(
        "No se pudo eliminar el contacto. Vuelve a intentarlo o verifica el servidor."
      );
    }
  };

  // JSX
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      
      {/* Contenedor principal */}
      <div className="max-w-5xl mx-auto px-4 py-10">

        {/* Encabezado */}
        <header className="mb-8">

          <div className="flex items-center justify-between flex-wrap gap-4">

            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-purple-600 uppercase">
                Desarrollo Web · ReactJS
              </p>

              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2">
                Agenda <span className="text-purple-600">ADSO</span>
              </h1>

              <p className="text-gray-500 mt-2">
                Gestiona tus contactos de forma rápida y sencilla.
              </p>
            </div>

            {/* Contador de contactos */}
            <div className="bg-white px-5 py-4 rounded-2xl shadow-sm border border-gray-100">
              <p className="text-xs text-gray-400 uppercase tracking-wide">
                Contactos
              </p>

              <p className="text-3xl font-bold text-purple-600">
                {contactos.length}
              </p>
            </div>

          </div>

          {/* Línea decorativa */}
          <div className="mt-6 h-1 w-20 bg-purple-600 rounded-full"></div>

        </header>

        {/* Mensaje de error */}
        {error && (
          <div className="mb-6 flex items-center gap-3 rounded-2xl bg-red-50 border border-red-200 px-5 py-4 shadow-sm">
            <span className="text-xl">⚠️</span>

            <p className="text-sm font-medium text-red-700">
              {error}
            </p>
          </div>
        )}

        {/* Estado de carga */}
        {cargando ? (
          <div className="flex flex-col items-center justify-center py-16">
            
            <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>

            <p className="text-sm text-gray-500 mt-4">
              Cargando contactos...
            </p>

          </div>
        ) : (
          <>
            {/* Formulario */}
            <div className="mb-8">
              <FormularioContacto onAgregar={onAgregarContacto} />
            </div>

            {/* Listado */}
            <section>

              <div className="flex items-center justify-between mb-4">

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Mis contactos
                  </h2>

                  <p className="text-sm text-gray-500">
                    Personas guardadas en tu agenda
                  </p>
                </div>

                <span className="hidden sm:block bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-2 rounded-full">
                  {contactos.length} registrados
                </span>

              </div>

              {contactos.length === 0 ? (

                // Sin contactos
                <div className="bg-white border border-dashed border-gray-300 rounded-3xl py-14 px-6 text-center shadow-sm">

                  <div className="text-5xl mb-4">
                    📇
                  </div>

                  <h3 className="text-lg font-bold text-gray-800">
                    Aún no tienes contactos
                  </h3>

                  <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
                    Agrega tu primer contacto usando el formulario de arriba
                    para comenzar a crear tu agenda.
                  </p>

                </div>

              ) : (

                // Lista de contactos
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  {contactos.map((c) => (
                    <ContactoCard
                      key={c.id}
                      nombre={c.nombre}
                      telefono={c.telefono}
                      correo={c.correo}
                      etiqueta={c.etiqueta}
                      onEliminar={() => onEliminarContacto(c.id)}
                    />
                  ))}

                </div>

              )}

            </section>
          </>
        )}

        {/* Pie de página */}
        <footer className="mt-12 pt-6 border-t border-gray-200 text-center">

          <p className="text-xs text-gray-400">
            Desarrollo Web – ReactJS | Proyecto Agenda ADSO
          </p>

          <p className="text-xs text-gray-400 mt-1">
            Instructor: Gustavo Adolfo Bolaños Dorado
          </p>

        </footer>

      </div>
    </div>
  );
}

// Exportamos el componente principal
export default App;