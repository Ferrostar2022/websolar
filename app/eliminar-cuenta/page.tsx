const supportEmail = "adolfoguerra.ahumada@gmail.com";

export default function EliminarCuentaPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white md:px-12 lg:px-20">
      <section className="mx-auto max-w-4xl">
        <a href="/" className="text-sm font-bold text-yellow-400">
          ← Volver a Solar
        </a>

        <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-8 md:p-12">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-yellow-400">
            Solicitud de baja
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-[-0.04em] md:text-6xl">
            Eliminación de cuenta Solar
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Desde esta página puedes solicitar la eliminación de tu cuenta Solar
            y de los datos asociados a tu perfil de usuario.
          </p>

          <div className="mt-10 grid gap-6">
            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">¿Cómo solicitarlo?</h2>
              <p className="mt-3 leading-7 text-slate-300">
                Envía un correo a soporte indicando tu nombre, correo registrado
                en la aplicación y la solicitud expresa de eliminación de cuenta.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Datos que pueden eliminarse</h2>
              <p className="mt-3 leading-7 text-slate-300">
                Se podrá eliminar la cuenta de usuario, datos de perfil y datos
                asociados al uso de la aplicación, según corresponda.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">
                Datos que podrían conservarse temporalmente
              </h2>
              <p className="mt-3 leading-7 text-slate-300">
                Algunos registros podrían conservarse por un período limitado si
                son necesarios para cumplimiento legal, seguridad, prevención de
                fraude, respaldo de solicitudes o resolución de incidencias.
              </p>
            </article>
          </div>

          <a
            href={`mailto:${supportEmail}?subject=Solicitud de eliminación de cuenta Solar`}
            className="mt-10 inline-block rounded-full bg-yellow-400 px-6 py-4 font-black text-slate-950"
          >
            Solicitar eliminación por correo
          </a>

          <p className="mt-6 text-sm leading-6 text-slate-400">
            Correo de soporte configurado: {supportEmail}
          </p>
        </div>
      </section>
    </main>
  );
}