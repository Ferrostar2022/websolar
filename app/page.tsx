"use client";

import { useEffect, useState } from "react";

const TARGET_USERS = 401;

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

const cards = [
  {
    title: "Jornada y operación",
    text: "Registra conducción, esperas, descansos, detenciones y tareas auxiliares durante el período de trabajo.",
  },
  {
    title: "Gastos y viáticos",
    text: "Ordena asignaciones, gastos operativos, viáticos y saldos para mantener claridad del período.",
  },
  {
    title: "Respaldo documental",
    text: "Mantén documentos laborales, evidencias y reportes PDF disponibles en un solo lugar.",
  },
];

function UsersCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const steps = 42;
    const increment = Math.ceil(TARGET_USERS / steps);

    const timer = window.setInterval(() => {
      setCount((current) => {
        const next = current + increment;
        if (next >= TARGET_USERS) {
          window.clearInterval(timer);
          return TARGET_USERS;
        }
        return next;
      });
    }, 28);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="inline-flex items-center gap-3 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 px-4 py-3">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-yellow-400 text-lg font-black text-slate-950">
        +
      </div>

      <div>
        <p className="text-2xl font-black leading-none text-yellow-300">
          +{count.toLocaleString("es-CL")}
        </p>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
          usuarios descargando SolarApp
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden px-5 py-6 md:px-10 lg:px-16">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(250,204,21,0.22),transparent_32%),linear-gradient(135deg,#020617_0%,#0f172a_52%,#020617_100%)]" />

        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
          <a href="#" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-yellow-400 text-xl font-black text-slate-950">
              S
            </div>

            <div>
              <p className="text-lg font-black leading-none">SolarApp</p>
              <p className="mt-1 text-xs font-semibold text-slate-400">
                por Gallinita Lab
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-6 text-sm font-semibold text-slate-300 md:flex">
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
            <a href="/soporte" className="hover:text-yellow-400">
              Soporte
            </a>
          </div>
        </nav>

        <div className="mx-auto grid max-w-6xl items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-yellow-300">
              Registro laboral inteligente
            </p>

            <h1 className="max-w-4xl text-4xl font-black leading-[0.98] tracking-[-0.04em] md:text-6xl lg:text-7xl">
              Bitácora digital para trabajadores
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
              SolarApp ayuda a registrar jornada, conducción, esperas,
              descansos, tareas auxiliares, gastos, viáticos y respaldos
              laborales en una plataforma simple, clara y trazable.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#descarga"
                className="rounded-full bg-yellow-400 px-6 py-3.5 font-black text-slate-950 shadow-[0_0_28px_rgba(250,204,21,0.22)] hover:bg-yellow-300"
              >
                Ver disponibilidad
              </a>

              <a
                href="/privacidad"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-black text-white hover:border-yellow-400 hover:text-yellow-300"
              >
                Política de privacidad
              </a>
            </div>

            <div className="mt-8">
              <UsersCounter />
            </div>
          </div>

          <div className="mx-auto w-full max-w-[390px]">
            <div className="rounded-[2rem] border border-white/15 bg-white/5 p-4 shadow-2xl backdrop-blur">
              <div className="rounded-[1.5rem] bg-slate-950 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-slate-400">
                      Estado actual
                    </p>
                    <p className="mt-1 text-2xl font-black">Ruta activa</p>
                  </div>

                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-yellow-400 text-2xl">
                    🚛
                  </div>
                </div>

                <div className="mt-5 rounded-[1.4rem] bg-slate-900 p-4">
                  <div className="relative h-52 overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(135deg,#1e293b,#020617)]">
                    <div className="absolute left-10 top-8 h-32 w-2 rounded-full bg-yellow-400" />
                    <div className="absolute bottom-14 left-10 right-10 h-2 rounded-full bg-yellow-400" />
                    <div className="absolute left-[31px] top-[102px] grid h-8 w-8 place-items-center rounded-full bg-white text-sm shadow-[0_0_0_10px_rgba(250,204,21,0.22)]">
                      ➜
                    </div>
                    <div className="absolute right-3 top-3 rounded-full bg-white/10 px-3 py-1 text-xs font-black">
                      GPS activo
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-3xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-bold text-slate-300">
                      Conducción
                    </span>
                    <strong className="text-xl text-yellow-400">
                      04:35 hrs
                    </strong>
                  </div>

                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <div className="h-2 w-2/3 rounded-full bg-yellow-400" />
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-xs font-bold text-slate-400">Espera</p>
                    <p className="mt-1 text-lg font-black">01:20</p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-xs font-bold text-slate-400">Gastos</p>
                    <p className="mt-1 text-lg font-black">$86.400</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="que-es"
        className="bg-white px-5 py-18 text-slate-950 md:px-10 lg:px-16"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-yellow-500">
            Qué es SolarApp
          </p>

          <div className="mt-4 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <h2 className="text-3xl font-black leading-none tracking-[-0.03em] md:text-5xl">
              Una forma más clara de respaldar el trabajo real
            </h2>

            <p className="text-base leading-7 text-slate-600 md:text-lg">
              SolarApp está diseñada inicialmente para conductores de transporte
              de carga y trabajadores en ruta que necesitan ordenar actividades,
              tiempos, documentos, gastos y evidencias de forma simple.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {cards.map((card) => (
              <article
                key={card.title}
                className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6"
              >
                <h3 className="text-xl font-black">{card.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="funciones"
        className="bg-slate-950 px-5 py-18 text-white md:px-10 lg:px-16"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-yellow-400">
            Funciones principales
          </p>

          <h2 className="mt-4 max-w-3xl text-3xl font-black leading-none tracking-[-0.03em] md:text-5xl">
            Todo lo importante de la operación en un solo lugar
          </h2>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 font-bold text-slate-100"
              >
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="planes"
        className="bg-white px-5 py-18 text-slate-950 md:px-10 lg:px-16"
      >
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-yellow-500">
              Planes
            </p>

            <h2 className="mt-4 text-3xl font-black leading-none tracking-[-0.03em] md:text-5xl">
              Comienza con prueba gratis
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-slate-600">
              El plan inicial está pensado para trabajadores que necesitan una
              herramienta personal, simple y ordenada para registrar su
              operación.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-4">
            <div className="rounded-[1.6rem] bg-slate-950 p-6 text-white">
              <p className="inline-flex rounded-full bg-yellow-400 px-4 py-1 text-sm font-black text-slate-950">
                Plan inicial
              </p>

              <h3 className="mt-5 text-2xl font-black">SolarApp Trabajador</h3>

              <p className="mt-4 text-4xl font-black text-yellow-400">
                CLP $3.900{" "}
                <span className="text-base text-slate-400">/ mes</span>
              </p>

              <p className="mt-5 leading-7 text-slate-300">
                Prueba gratis por 10 días. Incluye registro de actividades,
                indicadores, documentos y reportes PDF.
              </p>

              <a
                href="#descarga"
                className="mt-6 inline-block rounded-full bg-yellow-400 px-6 py-3.5 font-black text-slate-950 hover:bg-yellow-300"
              >
                Ver estado de descarga
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="descarga"
        className="bg-yellow-400 px-5 py-18 text-slate-950 md:px-10 lg:px-16"
      >
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-slate-800">
              Descarga
            </p>

            <h2 className="mt-4 max-w-3xl text-3xl font-black leading-none tracking-[-0.03em] md:text-5xl">
              SolarApp estará disponible para Android
            </h2>

            <p className="mt-5 max-w-2xl leading-7 text-slate-800">
              La aplicación se encontrará disponible desde Google Play cuando
              termine el proceso de revisión y publicación.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <span className="cursor-not-allowed rounded-full bg-slate-950 px-6 py-3.5 font-black text-white">
                Google Play próximamente
              </span>

              <a
                href="/eliminar-cuenta"
                className="rounded-full border-2 border-slate-950 px-6 py-3.5 font-black text-slate-950 hover:bg-slate-950 hover:text-white"
              >
                Solicitar eliminación de cuenta
              </a>
            </div>
          </div>

          <div className="rounded-[1.6rem] bg-white/55 p-5">
            <h3 className="text-xl font-black">Estado público</h3>

            <div className="mt-5 space-y-3">
              <p className="rounded-2xl bg-white/70 p-4 font-semibold">
                ✓ Sin APK público directo mientras Google Play revisa la app.
              </p>
              <p className="rounded-2xl bg-white/70 p-4 font-semibold">
                ✓ Privacidad, términos y soporte disponibles en la web.
              </p>
              <p className="rounded-2xl bg-white/70 p-4 font-semibold">
                ✓ Solicitud web para eliminación de cuenta y datos asociados.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contacto"
        className="bg-slate-950 px-5 py-18 text-white md:px-10 lg:px-16"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-yellow-400">
            Soporte
          </p>

          <h2 className="mt-4 max-w-3xl text-3xl font-black leading-none tracking-[-0.03em] md:text-5xl">
            Ayuda, soporte y solicitudes
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href="/soporte"
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 hover:border-yellow-400/50"
            >
              <h3 className="font-black">Soporte</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Contacto y ayuda.
              </p>
            </a>

            <a
              href="/privacidad"
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 hover:border-yellow-400/50"
            >
              <h3 className="font-black">Privacidad</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Uso de datos.
              </p>
            </a>

            <a
              href="/terminos"
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 hover:border-yellow-400/50"
            >
              <h3 className="font-black">Términos</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Condiciones de uso.
              </p>
            </a>

            <a
              href="/eliminar-cuenta"
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 hover:border-yellow-400/50"
            >
              <h3 className="font-black">Eliminar cuenta</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Solicitud de baja.
              </p>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950 px-5 py-8 text-slate-400 md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-black text-white">Gallinita Lab</p>
            <p className="mt-1 text-sm">
              SolarApp: registro y trazabilidad laboral para trabajadores en
              ruta.
            </p>
            <p className="mt-1 text-sm">
              Proyecto independiente desarrollado en Chile.
            </p>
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