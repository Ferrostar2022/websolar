const supportEmail = "adolfoguerra.ahumada@gmail.com";

export default function PrivacidadPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white md:px-12 lg:px-20">
      <section className="mx-auto max-w-4xl">
        <a href="/" className="text-sm font-bold text-yellow-400">
          ← Volver a Solar
        </a>

        <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-8 md:p-12">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-yellow-400">
            Política de privacidad
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-[-0.04em] md:text-6xl">
            Privacidad y tratamiento de datos
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Solar es una aplicación orientada al registro y trazabilidad laboral
            de conductores profesionales y trabajadores de terreno. Esta
            política explica de forma general qué datos pueden ser tratados y
            para qué fines.
          </p>

          <div className="mt-10 grid gap-6">
            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Datos que puede registrar Solar</h2>
              <p className="mt-3 leading-7 text-slate-300">
                La aplicación puede registrar datos de usuario, información de
                perfil, empleador, jornada, conducción, descansos, esperas,
                tareas auxiliares, gastos, viáticos, documentos, reportes y
                otros antecedentes ingresados por el propio usuario.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Finalidad del uso de datos</h2>
              <p className="mt-3 leading-7 text-slate-300">
                Los datos se utilizan para entregar funcionalidades de registro,
                trazabilidad, respaldo documental, generación de reportes,
                soporte, seguridad de la cuenta y mejora del servicio.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Ubicación y actividad operativa</h2>
              <p className="mt-3 leading-7 text-slate-300">
                Cuando el usuario utilice funciones de mapa, ruta o conducción,
                Solar puede usar datos de ubicación necesarios para mostrar la
                operación, registrar eventos o asociar actividades al uso de la
                aplicación.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Seguridad</h2>
              <p className="mt-3 leading-7 text-slate-300">
                Solar aplica medidas razonables para proteger la información del
                usuario, incluyendo autenticación, control de acceso y respaldo
                de datos según la configuración técnica del servicio.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 p-6">
              <h2 className="text-xl font-black">Eliminación de cuenta</h2>
              <p className="mt-3 leading-7 text-slate-300">
                El usuario puede solicitar la eliminación de su cuenta desde la
                página habilitada para este fin. Algunos datos podrían
                conservarse temporalmente cuando sea necesario por seguridad,
                cumplimiento, prevención de fraude o respaldo de solicitudes.
              </p>
            </article>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/eliminar-cuenta"
              className="rounded-full bg-yellow-400 px-6 py-4 font-black text-slate-950"
            >
              Solicitar eliminación de cuenta
            </a>

            <a
              href={`mailto:${supportEmail}?subject=Consulta sobre privacidad Solar`}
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