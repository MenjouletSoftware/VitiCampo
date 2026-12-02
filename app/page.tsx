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
    <main className="min-h-screen bg-gradient-to-b from-[#fdfdfd] via-[#f7f9f7] to-[#f4f7f4] flex items-center justify-center py-12 px-6">
      <div className="w-full max-w-4xl mx-auto space-y-8">
        <header className="text-center">
          <div className="inline-block px-4 py-2 rounded-md bg-white/40 backdrop-blur-sm">
            <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-[#1a3324]">VitiCampo</h1>
            <p className="mt-2 text-sm text-gray-700 max-w-2xl mx-auto">
              Diagnóstico fitosanitario con IA en 3 pasos para asesores vitícolas y viñedos.
            </p>
          </div>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <aside className="lg:col-span-1 bg-white shadow-md rounded-xl p-6 border border-gray-100">
            <h2 className="text-lg font-medium text-gray-800">Suscripción premium</h2>
            <p className="mt-2 text-sm text-gray-600">
              Diagnóstico agronómico con IA diseñado para asesores vitícolas y equipos técnicos.
            </p>

            <div className="mt-4">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-[#1a3324]">$149</span>
                <span className="text-sm text-gray-500">USD / mes</span>
              </div>
              <p className="mt-3 text-sm text-gray-600">
                Diagnóstico fitosanitario multimodal y plan técnico accionable en 3 pasos.
              </p>
            </div>

            <a
              href="/signup"
              className="mt-6 inline-block w-full text-center bg-[#1a3324] hover:bg-[#13261a] text-white px-4 py-2 rounded-md text-sm transition-colors"
            >
              Probar gratis por 30 días (sin tarjeta)
            </a>

            <a
              href={checkoutUrl}
              target={checkoutUrl.startsWith('http') ? '_blank' : undefined}
              rel={checkoutUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="mt-3 inline-block w-full text-center rounded-md border border-[#1a3324] px-4 py-2 text-sm font-medium text-[#1a3324] transition-colors hover:bg-[#f4f7f4]"
              aria-label="Suscribirse por $149 USD al mes"
            >
              Suscribirme por $149 USD/mes
            </a>
          </aside>

          <div className="lg:col-span-2 bg-white shadow-md rounded-xl p-6 border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xl font-medium text-gray-800">Analizar Viñedo</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Variedad de Uva</label>
                <input
                  value={variedadUva}
                  onChange={(e) => setVariedadUva(e.target.value)}
                  placeholder="Ej. Malbec"
                  className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3324]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fase Fenológica</label>
                <input
                  value={faseFenologica}
                  onChange={(e) => setFaseFenologica(e.target.value)}
                  placeholder="Ej. Envero"
                  className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3324]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Síntomas Visuales Detectados</label>
                <textarea
                  value={sintomasDetected}
                  onChange={(e) => setSintomasDetected(e.target.value)}
                  placeholder="Describe manchas, decoloración, pudrición, presencia de insectos, etc."
                  rows={6}
                  className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3324] resize-y"
                />
              </div>

              {error ? <p className="text-sm text-red-600">{error}</p> : null}

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#1a3324] hover:bg-[#13261a] text-white px-4 py-2 rounded-md text-sm disabled:opacity-60 transition-colors"
                  disabled={loading}
                >
                  {loading ? 'Analizando Viñedo...' : 'Generar Informe'}
                </button>
              </div>

              <p className="text-xs leading-relaxed text-gray-500">
                Herramienta de apoyo técnico. La decisión y prescripción final corresponden al ingeniero agrónomo. Tus datos son privados y confidenciales.
              </p>
            </form>

            {reporte ? (
              <div className="mt-6 bg-gray-50 border border-gray-100 rounded-md p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Informe Técnico</h4>
                <pre className="whitespace-pre-line text-sm text-gray-800 font-sans">{reporte}</pre>
              </div>
            ) : null}
          </div>
        </section>

        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-md">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1a3324]">Vista previa</p>
            <h2 className="mt-1 text-xl font-semibold text-gray-800">Ejemplo de Diagnóstico Real (Malbec - Envero)</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-[0.75fr_1.25fr]">
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-amber-800">Diagnóstico técnico</p>
              <p className="mt-2 text-sm text-gray-700">
                Posible estrés hídrico con afectación foliar moderada. Se observan síntomas compatibles con pérdida de turgencia y clorosis incipiente.
              </p>
              <p className="mt-3 text-sm font-semibold text-amber-900">Severidad: moderada</p>
            </div>

            <ol className="space-y-3">
              <li className="rounded-lg border border-gray-200 p-3 text-sm text-gray-700">
                <span className="mr-2 font-bold text-[#1a3324]">1.</span>
                Verificar humedad del suelo y presión hídrica antes de ajustar el riego.
              </li>
              <li className="rounded-lg border border-gray-200 p-3 text-sm text-gray-700">
                <span className="mr-2 font-bold text-[#1a3324]">2.</span>
                Confirmar con inspección foliar si existen signos de mildiu, oídio o deficiencia nutricional.
              </li>
              <li className="rounded-lg border border-gray-200 p-3 text-sm text-gray-700">
                <span className="mr-2 font-bold text-[#1a3324]">3.</span>
                Monitorear la evolución en 48 a 72 horas y aplicar únicamente acciones validadas por el ingeniero agrónomo.
              </li>
            </ol>
          </div>
        </section>

        <footer className="text-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} VitiCampo — Diagnóstico fitosanitario con IA para asesores vitícolas.</p>
          <p className="mt-2">
            Herramienta de apoyo técnico. La decisión y prescripción final corresponden al ingeniero agrónomo. Tus datos son privados y confidenciales.
          </p>
        </footer>
      </div>
    </main>
  );
}
