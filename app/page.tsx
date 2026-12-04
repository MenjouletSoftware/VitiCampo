'use client';

import React, { useState } from 'react';

type ApiResponse = { reporte?: string; error?: string };

const configuredCheckoutUrl = process.env.NEXT_PUBLIC_POLAR_CHECKOUT_URL?.trim();
const checkoutUrl = configuredCheckoutUrl && !/^https?:\/\/polar\.sh\/?$/i.test(configuredCheckoutUrl)
  ? configuredCheckoutUrl
  : '/signup';

export default function Page(): JSX.Element {
  const [variedadUva, setVariedadUva] = useState<string>('');
  const [faseFenologica, setFaseFenologica] = useState<string>('');
  const [sintomasDetected, setSintomasDetected] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [reporte, setReporte] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setReporte('');

    if (!variedadUva.trim() || !faseFenologica.trim() || !sintomasDetected.trim()) {
      setError('Por favor completa todos los campos.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/diagnostico', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          variedadUva: variedadUva.trim(),
          faseFenologica: faseFenologica.trim(),
          sintomasDetectados: sintomasDetected.trim(),
        }),
      });

      const data = (await res.json()) as ApiResponse;
      if (!res.ok) {
        const serverMessage = data?.error ?? 'Error en la solicitud';
        const isHighDemandMessage = serverMessage.includes('alta demanda') || serverMessage.includes('aguardá unos segundos');
        setError(isHighDemandMessage
          ? 'Los servidores de análisis agronómico están con alta demanda en este momento. Por favor, aguardá unos segundos e intentá nuevamente.'
          : serverMessage);
      } else {
        setReporte(data.reporte ?? '');
      }
    } catch {
      setError('Error de red');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#fdfdfd] via-[#f7f9f7] to-[#f4f7f4] px-6 py-12">
      <div className="mx-auto w-full max-w-5xl space-y-10">
        <header className="rounded-3xl border border-[#dfe6df] bg-white px-6 py-10 text-center shadow-md sm:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#68766c]">Diagnóstico fitosanitario con inteligencia artificial</p>
          <h1 className="mx-auto mt-4 max-w-4xl font-serif text-3xl font-semibold leading-tight text-[#1a3324] sm:text-5xl">
            Diagnosticá problemas en tu viñedo en 2 minutos, con un informe listo para el agrónomo.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-gray-600">
            Cargá variedad, fase fenológica y síntomas desde el cuartel para obtener un diagnóstico fitosanitario y un plan de acción en 3 pasos.
          </p>
          <a
            href="#analisis"
            className="mt-7 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#1a3324] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#13261a]"
          >
            Probar gratis por 30 días (sin tarjeta)
          </a>
        </header>

        <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-md sm:p-8">
          <h2 className="text-2xl font-semibold text-gray-900">Ejemplo de diagnóstico (Malbec - Envero)</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-[0.75fr_1.25fr]">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-amber-800">Diagnóstico técnico</p>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">
                Posible estrés hídrico con afectación foliar moderada. Se observan síntomas compatibles con pérdida de turgencia y clorosis incipiente.
              </p>
              <p className="mt-4 text-sm font-semibold text-amber-900">Severidad: moderada</p>
            </div>

            <ul className="space-y-3">
              <li className="rounded-xl border border-gray-200 p-4 text-sm text-gray-700">
                <span className="font-bold text-[#1a3324]">1. Verificar</span>{" "}
                humedad del suelo y presión hídrica antes de ajustar el riego.
              </li>
              <li className="rounded-xl border border-gray-200 p-4 text-sm text-gray-700">
                <span className="font-bold text-[#1a3324]">2. Confirmar</span>{" "}
                con inspección foliar si existen signos de mildiu, oídio o deficiencia nutricional.
              </li>
              <li className="rounded-xl border border-gray-200 p-4 text-sm text-gray-700">
                <span className="font-bold text-[#1a3324]">3. Monitorear</span>{" "}
                la evolución en 48 a 72 horas y aplicar únicamente acciones validadas por el ingeniero agrónomo.
              </li>
            </ul>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-md sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#68766c]">Cómo funciona</p>
            <h2 className="mt-2 text-2xl font-semibold text-gray-900">Simple desde el cuartel</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#f4f7f4] p-4">
                <p className="text-lg font-bold text-[#1a3324]">1</p>
                <p className="mt-2 text-sm font-semibold text-gray-800">Ingresá la variedad y el estado fenológico.</p>
              </div>
              <div className="rounded-2xl bg-[#f4f7f4] p-4">
                <p className="text-lg font-bold text-[#1a3324]">2</p>
                <p className="mt-2 text-sm font-semibold text-gray-800">Describí los síntomas observados.</p>
              </div>
              <div className="rounded-2xl bg-[#f4f7f4] p-4">
                <p className="text-lg font-bold text-[#1a3324]">3</p>
                <p className="mt-2 text-sm font-semibold text-gray-800">Recibí un informe y un plan en 3 pasos.</p>
              </div>
            </div>
          </div>

          <aside className="rounded-3xl border border-gray-100 bg-white p-6 shadow-md sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#68766c]">Para quién es</p>
            <h2 className="mt-2 text-xl font-semibold text-gray-900">Un apoyo técnico diario</h2>
            <ul className="mt-4 space-y-3 text-sm text-gray-700">
              <li>• Asesores vitícolas independientes</li>
              <li>• Ingenieros agrónomos de campo</li>
              <li>• Equipos técnicos de bodegas</li>
            </ul>
          </aside>
        </section>

        <section id="analisis" className="scroll-mt-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-md sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">Analizar Viñedo</h2>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Variedad de Uva</label>
              <input
                value={variedadUva}
                onChange={(e) => setVariedadUva(e.target.value)}
                placeholder="Ej. Malbec"
                className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3324]"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Fase Fenológica</label>
              <input
                value={faseFenologica}
                onChange={(e) => setFaseFenologica(e.target.value)}
                placeholder="Ej. Envero"
                className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3324]"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Síntomas Visuales Detectados</label>
              <textarea
                value={sintomasDetected}
                onChange={(e) => setSintomasDetected(e.target.value)}
                placeholder="Describe manchas, decoloración, pudrición, presencia de insectos, etc."
                rows={6}
                className="w-full resize-y rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3324]"
              />
            </div>

            {error ? <p className="text-sm text-red-600">{error}</p> : null}

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1a3324] px-4 py-2 text-sm text-white transition-colors hover:bg-[#13261a] disabled:opacity-60"
              disabled={loading}
            >
              {loading ? 'Analizando Viñedo...' : 'Generar Informe'}
            </button>

            <p className="text-xs leading-relaxed text-gray-500">
              Herramienta de apoyo técnico. La decisión y prescripción final corresponden al ingeniero agrónomo. Tus datos son privados y confidenciales.
            </p>
          </form>

          {reporte ? (
            <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-4">
              <h3 className="mb-2 text-sm font-medium text-gray-700">Informe Técnico</h3>
              <pre className="whitespace-pre-line font-sans text-sm text-gray-800">{reporte}</pre>
            </div>
          ) : null}
        </section>

        <section className="rounded-3xl border border-[#dfe6df] bg-white p-6 text-center shadow-md sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#68766c]">Precio y condiciones</p>
          <p className="mt-3 text-4xl font-black text-[#1a3324]">$149 USD/mes</p>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-gray-600">
            Incluye 30 días de prueba gratuita sin tarjeta. Al finalizar el mes de prueba podés suscribirte o cancelar en cualquier momento con un clic sin compromiso.
          </p>
          <a
            href={checkoutUrl}
            target={checkoutUrl.startsWith('http') ? '_blank' : undefined}
            rel={checkoutUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="mt-6 inline-flex items-center justify-center rounded-lg border border-[#1a3324] px-6 py-3 text-sm font-bold text-[#1a3324] transition-colors hover:bg-[#f4f7f4]"
          >
            Suscribirme por $149 USD/mes
          </a>
        </section>

        <footer className="rounded-3xl border border-gray-100 bg-white p-6 text-center text-xs text-gray-500 shadow-md">
          <h2 className="text-lg font-semibold text-gray-800">Quién está detrás</h2>
          <p className="mx-auto mt-2 max-w-3xl leading-relaxed">
            VitiCampo es una herramienta de apoyo agronómico desarrollada por Karol Menjoulet desde Argentina, creada para facilitar el trabajo técnico diario en el viñedo. La decisión y prescripción final siempre corresponden al profesional matriculado.
            <br />
            Contacto directo: <a href="mailto:kmenjoulet@gmail.com" className="font-semibold text-[#1a3324] underline">kmenjoulet@gmail.com</a>
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-5">
            <a href="#privacidad" className="font-semibold text-[#1a3324] underline">Política de Privacidad</a>
            <a href="#terminos" className="font-semibold text-[#1a3324] underline">Términos de Uso</a>
          </div>
          <div className="mx-auto mt-5 grid max-w-3xl gap-3 text-left sm:grid-cols-2">
            <p id="privacidad" className="rounded-xl bg-[#f4f7f4] p-4">
              <strong>Política de Privacidad:</strong> los datos, observaciones y diagnósticos de cada asesor son privados y confidenciales, y se usan únicamente para prestar el servicio solicitado.
            </p>
            <p id="terminos" className="rounded-xl bg-[#f4f7f4] p-4">
              <strong>Términos de Uso:</strong> VitiCampo brinda apoyo técnico orientativo y no reemplaza la evaluación ni la prescripción profesional del ingeniero agrónomo matriculado.
            </p>
          </div>
          <p className="mt-5">© {new Date().getFullYear()} VitiCampo. Herramienta de apoyo técnico. Tus datos son privados y confidenciales.</p>
        </footer>
      </div>
    </main>
  );
}
