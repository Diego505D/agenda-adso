// Componente principal de la aplicación Agenda ADSO.
// Se encarga de:
// - Cargar la lista de contactos desde la API.
// - Manejar estados globales (contactos, carga, error).
// - Conectar el formulario y las tarjetas de contactos.

// Importamos hooks de React
import { useEffect, useState } from "react";

// Importamos las funciones de la API
import {
  listarContactos,
  crearContacto,
  eliminarContactoPorId,
} from "./api";

// Importamos la configuración global de la aplicación
import { APP_INFO } from "./config";

// Importamos componentes hijos
import FormularioContacto from "./components/FormularioContacto";
import ContactoCard from "./components/ContactoCard";

function App() {
  // Estado que almacena la lista de contactos obtenidos de la API
  const [contactos, setContactos] = useState([]);

  // Estado para el término de búsqueda
  const [busqueda, setBusqueda] = useState("");

  // Estado para el orden: true = A-Z, false = Z-A
  const [ordenAsc, setOrdenAsc] = useState(true);

  // Estado que indica si estamos cargando información
  const [cargando, setCargando] = useState(true);

  // Estado para guardar mensajes de error
  const [error, setError] = useState("");

  // Cargar contactos desde la API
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

  // Función para agregar un nuevo contacto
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

  // Filtramos los contactos según lo escrito en el buscador
  const contactosFiltrados = contactos.filter((c) => {
    const termino = busqueda.toLowerCase();

    const nombre = c.nombre.toLowerCase();
    const correo = c.correo.toLowerCase();
    const telefono = String(c.telefono || "").toLowerCase();
    const etiqueta = (c.etiqueta || "").toLowerCase();

    return (
      nombre.includes(termino) ||
      correo.includes(termino) ||
      telefono.includes(termino) ||
      etiqueta.includes(termino)
    );
  });

  // Ordenamos los contactos filtrados por nombre
  const contactosOrdenados = [...contactosFiltrados].sort((a, b) => {
    const nombreA = a.nombre.toLowerCase();
    const nombreB = b.nombre.toLowerCase();

    if (nombreA < nombreB) return ordenAsc ? -1 : 1;
    if (nombreA > nombreB) return ordenAsc ? 1 : -1;

    return 0;
  });

  // JSX que renderiza toda la aplicación
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-blue-950 to-slate-950">

      {/* Contenedor principal centrado */}
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* Encabezado principal */}
        <header className="mb-8">
          <p className="text-xs tracking-[0.3em] text-white uppercase">
            Desarrollo Web ReactJS Ficha {APP_INFO.ficha}
          </p>

          <h1 className="text-4xl font-extrabold text-white mt-2">
            {APP_INFO.titulo}
          </h1>

          <p className="text-sm text-white mt-1">
            {APP_INFO.subtitulo}
          </p>
        </header>

        {/* Mensaje de error */}
        {error && (
          <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3">
            <p className="text-sm font-medium text-red-700">
              {error}
            </p>
          </div>
        )}

        {/* Cargando */}
        {cargando ? (
          <p className="text-sm text-gray-500">
            Cargando contactos...
          </p>
        ) : (
          <>
            {/* Formulario para crear contactos */}
            <FormularioContacto onAgregar={onAgregarContacto} />

            {/* Buscador y botón de orden */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">

              <input
                type="text"
                className="w-full md:flex-1 rounded-xl p-1 px-4 border border-gray-500 focus:ring-purple-500 focus:border-purple-500 text-sm"
                placeholder="Buscar por nombre, telefono, correo o etiqueta..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setOrdenAsc((prev) => !prev)}
                className="bg-gray-100 text-gray-700 text-sm px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-200"
              >
                {ordenAsc ? "Ordenar Z-A" : "Ordenar A-Z"}
              </button>
            </div>

            {/* CONTADOR DE CONTACTOS */}
            <p className="text-xl text-white mb-3">
              {busqueda
                ? `Mostrando ${contactosOrdenados.length} de ${contactos.length} contactos`
                : `Mostrando ${contactos.length} contactos`}
            </p>

            {/* Listado de contactos */}
            <section className="space-y-4">

              {contactosOrdenados.length === 0 ? (

                // Mensaje cuando no existen resultados
                <p className="text-sm text-red-500 rounded-xl font-medium">
                  No se encontraron contactos que coincidan con la búsqueda
                </p>

              ) : (

                // Recorremos los contactos
                contactosOrdenados.map((c) => (
                  <ContactoCard
                    key={c.id}
                    nombre={c.nombre}
                    telefono={c.telefono}
                    correo={c.correo}
                    empresa={c.empresa}
                    etiqueta={c.etiqueta}
                    onEliminar={() => onEliminarContacto(c.id)}
                  />
                ))
              )}

            </section>
          </>
        )}

        {/* Pie de página */}
        <footer className="mt-8 text-xs text-gray-400">
          <p>
            Desarrollo Web – ReactJS | Proyecto Agenda ADSO
          </p>

          <p>
            Instructor: Gustavo Adolfo Bolaños Dorado
          </p>
        </footer>

      </div>
    </div>
  );
}

// Exportamos el componente principal
export default App;
