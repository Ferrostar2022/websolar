const supportEmail = "adolfoguerra.ahumada@gmail.com";

export default function TerminosPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white md:px-12 lg:px-20">
      <section className="mx-auto max-w-4xl">
        <a href="/" className="text-sm font-bold text-yellow-400">
          ← Volver a Solar
        </a>

        <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-8 md:p-12">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-yellow-400">
            Términos y condiciones
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-[-0.04em] md:text-6xl">
            Condiciones de uso de Solar
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Al utilizar Solar, el usuario acepta usar la aplicación como una
            herramienta de registro, organización y respaldo de información
            laboral y operativa.
          </p>

          <div className="mt-10 grid gap-6">
            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Uso de la aplicación</h2>
              <p className="mt-3 leading-7 text-slate-300">
                Solar permite registrar jornadas, conducción, descansos, esperas,
                tareas auxiliares, gastos, viáticos, documentos y reportes. El
                usuario es responsable de ingresar información correcta,
                suficiente y actualizada.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Naturaleza de la información</h2>
              <p className="mt-3 leading-7 text-slate-300">
                Los reportes generados por Solar se basan en la información
                registrada por el usuario. La aplicación no reemplaza asesoría
                profesional, fiscalización laboral ni resolución de conflictos.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Cuenta de usuario</h2>
              <p className="mt-3 leading-7 text-slate-300">
                El usuario debe mantener la confidencialidad de sus credenciales
                de acceso y utilizar la cuenta de forma personal, responsable y
                conforme a la finalidad de la aplicación.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Planes y suscripción</h2>
              <p className="mt-3 leading-7 text-slate-300">
                Solar podrá ofrecer período de prueba y planes de pago. Las
                condiciones comerciales, precios, duración de prueba y medios de
                pago podrán informarse dentro de la aplicación o en esta web.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Baja y eliminación de cuenta</h2>
              <p className="mt-3 leading-7 text-slate-300">
                El usuario puede solicitar la eliminación de su cuenta mediante
                la página habilitada para este proceso o comunicándose con
                soporte.
              </p>
            </article>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/eliminar-cuenta"
              className="rounded-full bg-yellow-400 px-6 py-4 font-black text-slate-950"
            >
              Eliminar cuenta
            </a>

            <a
              href={`mailto:${supportEmail}?subject=Consulta sobre términos Solar`}
              className="rounded-full border border-white/20 px-6 py-4 font-black text-white"
            >
              Contactar soporte
            </a>
          </div>

          <p className="mt-8 text-sm text-slate-400">
            Última actualización: junio de 2026.
          </p>
        </div>
      </section>
    </main>
  );
}