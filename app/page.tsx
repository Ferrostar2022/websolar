const features = [
  "Registro de jornada",
  "Conducción",
  "Esperas",
  "Descansos",
  "Tareas auxiliares",
  "Gastos operativos",
  "Viáticos",
  "Reportes PDF",
  "Documentos laborales",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden px-6 py-8 md:px-12 lg:px-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(250,204,21,0.24),transparent_35%),linear-gradient(135deg,#020617_0%,#0f172a_55%,#020617_100%)]" />

        <nav className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-yellow-400 font-black text-slate-950 shadow-[0_0_35px_rgba(250,204,21,0.45)]">
              S
            </div>
            <span className="text-2xl font-black tracking-tight">Solar</span>
          </div>

          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-300 md:flex">
            <a href="#que-es" className="hover:text-yellow-400">
              Qué es
            </a>
            <a href="#funciones" className="hover:text-yellow-400">
              Funciones
            </a>
            <a href="#planes" className="hover:text-yellow-400">
              Planes
            </a>
            <a href="#descarga" className="hover:text-yellow-400">
              Descargar
            </a>
            <a href="/eliminar-cuenta" className="hover:text-yellow-400">
              Baja de cuenta
            </a>
          </div>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-16 py-24 lg:grid-cols-[1.08fr_0.92fr] lg:py-32">
          <div>
            <p className="mb-5 text-sm font-black uppercase tracking-[0.25em] text-yellow-400">
              Registro laboral inteligente
            </p>

            <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.06em] md:text-7xl">
              Registro, trazabilidad y respaldo laboral para conductores
              profesionales
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              Solar ayuda a registrar jornadas, conducción, esperas, descansos,
              tareas auxiliares, gastos, viáticos y respaldos laborales en una
              bitácora digital clara, ordenada y trazable.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#descarga"
                className="rounded-full bg-yellow-400 px-6 py-4 font-black text-slate-950 shadow-[0_0_30px_rgba(250,204,21,0.25)]"
              >
                Descargar aplicación
              </a>

              <a
                href="/eliminar-cuenta"
                className="rounded-full border border-white/20 px-6 py-4 font-black text-white hover:border-yellow-400 hover:text-yellow-400"
              >
                Solicitar baja de cuenta
              </a>
            </div>
          </div>

          <div className="relative mx-auto h-[520px] w-full max-w-[430px] overflow-hidden rounded-[2.5rem] border border-white/15 bg-slate-900 shadow-2xl">
            <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0_48%,rgba(250,204,21,0.25)_49%_51%,transparent_52%),linear-gradient(45deg,#111827,#020617)]" />

            <div className="absolute left-8 top-8 rounded-full bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur">
              Ruta activa
            </div>

            <div className="absolute bottom-28 left-28 top-24 w-2 rounded-full bg-yellow-400" />
            <div className="absolute bottom-28 left-28 right-24 h-2 rounded-full bg-yellow-400" />

            <div className="absolute left-[102px] top-[265px] h-8 w-8 rounded-full bg-white shadow-[0_0_0_12px_rgba(250,204,21,0.25)]" />

            <div className="absolute bottom-8 left-8 right-8 rounded-3xl bg-slate-950/80 p-6 backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Conducción</span>
                <strong className="text-2xl text-yellow-400">04:35 hrs</strong>
              </div>

              <div className="mt-4 h-2 rounded-full bg-white/10">
                <div className="h-2 w-2/3 rounded-full bg-yellow-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="que-es"
        className="bg-white px-6 py-24 text-slate-950 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-yellow-500">
            Qué es Solar
          </p>

          <h2 className="mt-4 max-w-4xl text-4xl font-black leading-none tracking-[-0.04em] md:text-6xl">
            Una plataforma para demostrar el trabajo real en terreno
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Solar está diseñada inicialmente para conductores de transporte de
            carga, pero preparada para adaptarse a trabajadores de terreno que
            necesitan registrar actividades, tiempos, evidencias y documentos de
            forma confiable.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-xl font-black">
                Jornadas difíciles de demostrar
              </h3>
              <p className="mt-4 leading-7 text-slate-600">
                Solar permite registrar actividades reales durante el período
                operativo, con trazabilidad clara para el trabajador.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-xl font-black">Esperas sin respaldo</h3>
              <p className="mt-4 leading-7 text-slate-600">
                El sistema ayuda a registrar tiempos de espera, detenciones y
                tareas asociadas a la operación.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-xl font-black">Documentos dispersos</h3>
              <p className="mt-4 leading-7 text-slate-600">
                Centraliza contratos, anexos, respaldos laborales, documentos y
                reportes en un solo lugar.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        id="funciones"
        className="bg-slate-950 px-6 py-24 text-white md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-yellow-400">
            Funciones principales
          </p>

          <h2 className="mt-4 max-w-4xl text-4xl font-black leading-none tracking-[-0.04em] md:text-6xl">
            Todo lo importante de la operación en un solo lugar
          </h2>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 font-bold"
              >
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="planes"
        className="bg-white px-6 py-24 text-slate-950 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-yellow-500">
            Planes
          </p>

          <h2 className="mt-4 max-w-4xl text-4xl font-black leading-none tracking-[-0.04em] md:text-6xl">
            Comienza con prueba gratis
          </h2>

          <div className="mt-12 max-w-md rounded-[2rem] border border-slate-200 bg-slate-50 p-8">
            <h3 className="text-2xl font-black">Solar Trabajador</h3>

            <p className="mt-4 text-5xl font-black">
              CLP $3.900{" "}
              <span className="text-lg text-slate-500">/ mes</span>
            </p>

            <p className="mt-5 leading-7 text-slate-600">
              Prueba gratis por 10 días. Incluye registro de actividades,
              indicadores, documentos y reportes PDF.
            </p>

            <a
              href="#descarga"
              className="mt-8 inline-block rounded-full bg-yellow-400 px-6 py-4 font-black text-slate-950"
            >
              Quiero probar Solar
            </a>
          </div>
        </div>
      </section>

      <section
        id="descarga"
        className="bg-yellow-400 px-6 py-24 text-slate-950 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-slate-800">
            Descarga
          </p>

          <h2 className="mt-4 max-w-4xl text-4xl font-black leading-none tracking-[-0.04em] md:text-6xl">
            Solar estará disponible para Android
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-800">
            La aplicación se encontrará disponible para descarga desde Google
            Play cuando termine el proceso de publicación.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#"
              className="rounded-full bg-slate-950 px-6 py-4 font-black text-white"
            >
              Google Play próximamente
            </a>

            <a
              href="/eliminar-cuenta"
              className="rounded-full border border-slate-950 px-6 py-4 font-black text-slate-950"
            >
              Solicitar eliminación de cuenta
            </a>
          </div>
        </div>
      </section>

      <section
        id="contacto"
        className="bg-slate-950 px-6 py-24 text-white md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-yellow-400">
            Soporte
          </p>

          <h2 className="mt-4 max-w-4xl text-4xl font-black leading-none tracking-[-0.04em] md:text-6xl">
            Ayuda, soporte y solicitudes
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Desde esta web podrás acceder a información de soporte, términos,
            privacidad y solicitud de eliminación de cuenta.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/soporte"
              className="rounded-full bg-yellow-400 px-6 py-4 font-black text-slate-950"
            >
              Ir a soporte
            </a>

            <a
              href="/privacidad"
              className="rounded-full border border-white/20 px-6 py-4 font-black text-white"
            >
              Política de privacidad
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950 px-6 py-10 text-slate-400 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-black text-white">Solar</p>
            <p className="mt-2 text-sm">
              Registro y trazabilidad laboral para conductores profesionales.
            </p>
            <p className="mt-2 text-sm">Creado por GallinaLab.</p>
          </div>

          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            <a href="/privacidad" className="hover:text-yellow-400">
              Privacidad
            </a>
            <a href="/terminos" className="hover:text-yellow-400">
              Términos
            </a>
            <a href="/eliminar-cuenta" className="hover:text-yellow-400">
              Eliminar cuenta
            </a>
            <a href="/soporte" className="hover:text-yellow-400">
              Soporte
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}