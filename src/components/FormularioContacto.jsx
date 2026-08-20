// Importamos React y el hook useState para manejar estados locales del componente
import { useState } from "react";

// Componente FormularioContacto
function FormularioContacto({ onAgregar }) {
  // Estado principal del formulario
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    empresa: "",
    etiqueta: "",
  });

  // Estado para almacenar los mensajes de error
  const [errores, setErrores] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    empresa: "",
    etiqueta: "",
  });

  // Estado que indica si el formulario está enviando información
  const [enviando, setEnviando] = useState(false);

  // Función para manejar los cambios de los inputs
  const onChange = (e) => {
    const { name, value } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  // Función para validar el formulario
  function validarFormulario() {
    const nuevosErrores = {
      nombre: "",
      telefono: "",
      correo: "",
      empresa: "",
      etiqueta: "",
    };

    // Validación del nombre
    if (!form.nombre.trim()) {
      nuevosErrores.nombre = "El nombre es obligatorio.";
    }

    // Validación del teléfono
    if (!form.telefono.trim()) {
      nuevosErrores.telefono = "El teléfono es obligatorio.";
    }

    // Validación del correo
    if (!form.correo.trim()) {
      nuevosErrores.correo = "El correo es obligatorio.";
    } else if (!form.correo.includes("@")) {
      nuevosErrores.correo = "El correo debe contener @.";
    }

    // Validación de empresa
    if (!form.empresa.trim()) {
      nuevosErrores.empresa = "La empresa es obligatoria.";
    }

    // Validación de etiqueta
    if (!form.etiqueta.trim()) {
      nuevosErrores.etiqueta = "La etiqueta es obligatoria.";
    }

    // Guardamos los errores
    setErrores(nuevosErrores);

    // Retornamos true solamente si no existen errores
    return (
      !nuevosErrores.nombre &&
      !nuevosErrores.telefono &&
      !nuevosErrores.correo &&
      !nuevosErrores.empresa &&
      !nuevosErrores.etiqueta
    );
  }

  // Función para enviar el formulario
  const onSubmit = async (e) => {
    e.preventDefault();

    // Validamos el formulario
    const esValido = validarFormulario();

    // Si existen errores, no continuamos
    if (!esValido) return;

    try {
      // Activamos el estado de envío
      setEnviando(true);

      // Guardamos el contacto
      await onAgregar(form);

      // Esperamos 1 segundo para mostrar "Guardando..."
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Limpiamos el formulario
      setForm({
        nombre: "",
        telefono: "",
        correo: "",
        empresa: "",
        etiqueta: "",
      });

      // Limpiamos los errores
      setErrores({
        nombre: "",
        telefono: "",
        correo: "",
        empresa: "",
        etiqueta: "",
      });
    } finally {
      // Volvemos a activar el botón
      setEnviando(false);
    }
  };

  return (
    <form
      className="bg-white rounded-3xl p-6 md:p-8 shadow-lg border border-gray-100 mb-8"
      onSubmit={onSubmit}
    >
      {/* Encabezado */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-purple-100 rounded-xl flex items-center justify-center text-xl">
            👤
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Nuevo contacto
            </h2>

            <p className="text-sm text-gray-500">
              Agrega una persona a tu agenda
            </p>
          </div>
        </div>

        <div className="h-1 w-12 bg-purple-600 rounded-full mt-4"></div>
      </div>

      {/* Campos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Nombre */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nombre *
          </label>

          <input
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3
                       outline-none transition-all
                       focus:bg-white focus:border-purple-500
                       focus:ring-2 focus:ring-purple-100"
            name="nombre"
            placeholder="Ej: Camila Pérez"
            value={form.nombre}
            onChange={onChange}
          />

          {errores.nombre && (
            <p className="mt-2 text-xs font-medium text-red-600">
              ⚠️ {errores.nombre}
            </p>
          )}
        </div>

        {/* Teléfono */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Teléfono *
          </label>

          <input
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3
                       outline-none transition-all
                       focus:bg-white focus:border-purple-500
                       focus:ring-2 focus:ring-purple-100"
            name="telefono"
            placeholder="Ej: 300 123 4567"
            value={form.telefono}
            onChange={onChange}
          />

          {errores.telefono && (
            <p className="mt-2 text-xs font-medium text-red-600">
              ⚠️ {errores.telefono}
            </p>
          )}
        </div>

        {/* Correo */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Correo *
          </label>

          <input
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3
                       outline-none transition-all
                       focus:bg-white focus:border-purple-500
                       focus:ring-2 focus:ring-purple-100"
            name="correo"
            placeholder="Ej: camila@sena.edu.co"
            value={form.correo}
            onChange={onChange}
          />

          {errores.correo && (
            <p className="mt-2 text-xs font-medium text-red-600">
              ⚠️ {errores.correo}
            </p>
          )}
        </div>

        {/* Empresa */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Empresa *
          </label>

          <input
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3
                       outline-none transition-all
                       focus:bg-white focus:border-purple-500
                       focus:ring-2 focus:ring-purple-100"
            name="empresa"
            placeholder="Ej: SENA"
            value={form.empresa}
            onChange={onChange}
          />

          {errores.empresa && (
            <p className="mt-2 text-xs font-medium text-red-600">
              ⚠️ {errores.empresa}
            </p>
          )}
        </div>

        {/* Etiqueta */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Etiqueta *
          </label>

          <input
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3
                       outline-none transition-all
                       focus:bg-white focus:border-purple-500
                       focus:ring-2 focus:ring-purple-100"
            name="etiqueta"
            placeholder="Ej: Trabajo"
            value={form.etiqueta}
            onChange={onChange}
          />

          {errores.etiqueta && (
            <p className="mt-2 text-xs font-medium text-red-600">
              ⚠️ {errores.etiqueta}
            </p>
          )}
        </div>
      </div>

      {/* Botón */}
      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={enviando}
          className="w-full md:w-auto
                     bg-purple-600 hover:bg-purple-700
                     disabled:bg-purple-300
                     disabled:cursor-not-allowed
                     text-white px-7 py-3 rounded-xl
                     font-semibold shadow-md
                     transition-all duration-200
                     hover:-translate-y-0.5
                     hover:shadow-lg"
        >
          {enviando ? "⏳ Guardando..." : "➕ Agregar contacto"}
        </button>
      </div>
    </form>
  );
}

// Exportamos el componente
export default FormularioContacto;