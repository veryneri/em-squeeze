import "./App.css";

function App() {
  return (
    <main className="min-h-full flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden fade-in">
        {/* <!-- Header --> */}
        <header className="bg-gradient-to-r from-blue-600 to-purple-700 p-6 text-center">
          <div className="text-4xl mb-2">🩺</div>
          <h1 className="text-xl font-bold text-white mb-2 leading-tight">
            Guía Profesional: Manejo Integral del Paciente con Diabetes Mellitus
            Tipo 2
          </h1>
          <p className="text-blue-100 text-sm">
            Aprende cómo la Terapia Molecular puede transformar tus resultados
            clínicos
          </p>
        </header>

        {/* <!-- Description --> */}
        <section className="p-6 bg-gray-50">
          <div className="text-center mb-4">
            <span className="text-2xl">💡</span>
            <p className="text-sm text-gray-700 mt-2 leading-relaxed">
              Descubre un protocolo clínico basado en evidencia, diseñado para
              optimizar la función mitocondrial, mejorar la sensibilidad a la
              insulina y reducir complicaciones metabólicas mediante el uso de{" "}
              <strong>Carzilasa</strong> (pirofosfato de tiamina) y{" "}
              <strong>Nucleasas RD Nuverasa</strong>.
            </p>
          </div>

          <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">
            🔬 ¿Qué encontrarás en esta guía?
          </h2>
          <ul className="space-y-3">
            <li className="flex items-start text-sm text-gray-700">
              <span className="text-blue-600 mr-3 mt-0.5">✅</span>
              <span>Estructura del tratamiento paso a paso</span>
            </li>
            <li className="flex items-start text-sm text-gray-700">
              <span className="text-blue-600 mr-3 mt-0.5">✅</span>
              <span>Dosis recomendadas vía intramuscular e intravenosa</span>
            </li>
            <li className="flex items-start text-sm text-gray-700">
              <span className="text-blue-600 mr-3 mt-0.5">✅</span>
              <span>Beneficios clínicos comprobables</span>
            </li>
            <li className="flex items-start text-sm text-gray-700">
              <span className="text-blue-600 mr-3 mt-0.5">✅</span>
              <span>
                Recomendaciones para evaluación y seguimiento del paciente
              </span>
            </li>
            <li className="flex items-start text-sm text-gray-700">
              <span className="text-blue-600 mr-3 mt-0.5">✅</span>
              <span>
                Consideraciones de seguridad y personalización terapéutica
              </span>
            </li>
          </ul>
        </section>

        {/* <!-- Target Audience --> */}
        <section className="p-6 bg-blue-50">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
            🧬 Ideal para:
          </h3>
          <div className="space-y-2">
            <div className="flex items-center text-sm text-gray-700">
              <span className="mr-3">👨‍⚕️</span>
              <span>Médicos generales</span>
            </div>
            <div className="flex items-center text-sm text-gray-700">
              <span className="mr-3">👩‍⚕️</span>
              <span>Especialistas en medicina funcional y regenerativa</span>
            </div>
            <div className="flex items-center text-sm text-gray-700">
              <span className="mr-3">💉</span>
              <span>
                Nutriólogos clínicos, terapeutas y profesionales de la salud
                interesados en actualizarse
              </span>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-800 mb-4 mt-6 text-center">
            🌟 Beneficios de descargar esta guía:
          </h3>
          <ul className="space-y-2">
            <li className="flex items-start text-sm text-gray-700">
              <span className="text-blue-600 mr-2 mt-1">•</span>
              <span>Potencia tus resultados clínicos</span>
            </li>
            <li className="flex items-start text-sm text-gray-700">
              <span className="text-blue-600 mr-2 mt-1">•</span>
              <span>Aplica protocolos seguros y eficaces</span>
            </li>
            <li className="flex items-start text-sm text-gray-700">
              <span className="text-blue-600 mr-2 mt-1">•</span>
              <span>Diferénciate como profesional con enfoque molecular</span>
            </li>
            <li className="flex items-start text-sm text-gray-700">
              <span className="text-blue-600 mr-2 mt-1">•</span>
              <span>
                Recibe acceso anticipado a materiales exclusivos y cursos
                especializados de Terapia Molecular Efectiva
              </span>
            </li>
          </ul>
        </section>

        {/* <!-- Form --> */}
        <section className="p-6">
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              📩 Descarga tu guía gratuita
            </h3>
            <p className="text-sm text-gray-600">
              Déjanos tus datos para recibir la guía y actualizaciones sobre
              próximos lanzamientos y capacitaciones de Expansión Médica.
            </p>
          </div>
          <form id="healthForm" className="space-y-4">
            <div>
              <label
                htmlFor="nombre"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                📍 Nombre completo
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Dr. Juan Pérez García"
              />
            </div>

            <div>
              <label
                htmlFor="especialidad"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                📍 Especialidad / Profesión
              </label>
              <select
                id="especialidad"
                name="especialidad"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="">Selecciona tu especialidad</option>
                <option value="medico-general">Médico General</option>
                <option value="medicina-funcional">Medicina Funcional</option>
                <option value="medicina-regenerativa">
                  Medicina Regenerativa
                </option>
                <option value="endocrinologo">Endocrinólogo</option>
                <option value="nutriologo">Nutriólogo Clínico</option>
                <option value="terapeuta">Terapeuta</option>
                <option value="otro">Otro profesional de la salud</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="whatsapp"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                📍 Teléfono WhatsApp
              </label>
              <input
                type="tel"
                id="whatsapp"
                name="whatsapp"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="+52 55 1234 5678"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                📍 Correo electrónico
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="doctor@email.com"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-700 text-white font-bold py-4 px-6 rounded-lg hover:from-blue-700 hover:to-purple-800 transform hover:scale-105 transition-all duration-200 pulse-animation"
            >
              🩺 DESCARGAR GUÍA PROFESIONAL
            </button>
          </form>

          {/* <!-- Success Message --> */}
          <div
            id="successMessage"
            className="hidden mt-4 p-4 bg-blue-100 border border-blue-400 rounded-lg"
          >
            <div className="flex items-center">
              <span className="text-blue-600 text-xl mr-2">✅</span>
              <div>
                <p className="text-blue-800 font-semibold">
                  ¡Registro exitoso!
                </p>
                <p className="text-blue-700 text-sm">
                  Te enviaremos la guía profesional a tu correo en los próximos
                  minutos y te contactaremos vía WhatsApp.
                </p>
              </div>
            </div>
          </div>

          {/* <!-- Trust Elements --> */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500 mb-2">
              🔒 Tus datos están 100% seguros
            </p>
            <p className="text-xs text-gray-400">
              No spam • Contenido de calidad • Cancela cuando quieras
            </p>
          </div>
        </section>

        {/* <!-- Contact Info --> */}
        <footer className="bg-gray-100 p-4 text-center">
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-800 mb-2">
              🧭 Expansión Médica — Contigo en cada paso
            </h4>
            <div className="space-y-1">
              <p className="text-sm text-gray-600">
                💬 <strong>Ing. Yesica Alcántara</strong>
              </p>
              <p className="text-xs text-gray-600">
                Especialista en Terapia Molecular Efectiva
              </p>
              <p className="text-sm text-blue-600 font-medium">
                📱 WhatsApp: 55 1340 8557
              </p>
            </div>
          </div>
          <div className="border-t pt-3">
            <p className="text-xs text-gray-500">
              Únete a más de <strong>2,000 profesionales</strong> que ya aplican
              protocolos de Terapia Molecular
            </p>
            <div className="flex justify-center space-x-1 mt-1">
              <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}

export default App;
