const supportEmail = "adolfoguerra.ahumada@gmail.com";

export default function SoportePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white md:px-12 lg:px-20">
      <section className="mx-auto max-w-4xl">
        <a href="/" className="text-sm font-bold text-yellow-400">
          ← Volver a Solar
        </a>

        <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-8 md:p-12">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-yellow-400">
            Soporte
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-[-0.04em] md:text-6xl">
            Ayuda y contacto Solar
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Si necesitas ayuda con tu cuenta, acceso, reportes, suscripción,
            eliminación de cuenta o funcionamiento de la aplicación, puedes
            contactar al equipo de soporte de Solar.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Soporte de cuenta</h2>
              <p className="mt-3 leading-7 text-slate-300">
                Ayuda para inicio de sesión, recuperación de acceso, validación
                de correo y configuración de cuenta.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Soporte de registros</h2>
              <p className="mt-3 leading-7 text-slate-300">
                Consultas sobre jornada, conducción, descanso, espera, gastos,
                viáticos, documentos y reportes.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Eliminación de cuenta</h2>
              <p className="mt-3 leading-7 text-slate-300">
                Solicitudes de baja, eliminación de cuenta y consultas sobre
                datos asociados al perfil del usuario.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Contacto comercial</h2>
              <p className="mt-3 leading-7 text-slate-300">
                Consultas relacionadas con planes, empresas, administración,
                colaboración o futuras integraciones.
              </p>
            </article>
          </div>

          <div className="mt-10 rounded-3xl bg-yellow-400 p-6 text-slate-950">
            <h2 className="text-2xl font-black">Correo de soporte</h2>
            <p className="mt-3 leading-7">
              Para contactar a Solar, escribe al siguiente correo:
            </p>

            <a
              href={`mailto:${supportEmail}?subject=Soporte Solar`}
              className="mt-5 inline-block rounded-full bg-slate-950 px-6 py-4 font-black text-white"
            >
              Enviar correo a soporte
            </a>

            <p className="mt-4 text-sm font-bold">{supportEmail}</p>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/privacidad"
              className="rounded-full border border-white/20 px-6 py-4 font-black text-white"
            >
              Política de privacidad
            </a>

            <a
              href="/terminos"
              className="rounded-full border border-white/20 px-6 py-4 font-black text-white"
            >
              Términos y condiciones
            </a>

            <a
              href="/eliminar-cuenta"
              className="rounded-full bg-yellow-400 px-6 py-4 font-black text-slate-950"
            >
              Eliminar cuenta
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}