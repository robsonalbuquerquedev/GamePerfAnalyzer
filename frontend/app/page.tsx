
import DeviceStatus from "../components/DeviceStatus";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
              G
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                GamePerf Analyzer
              </h1>

              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Android Game Performance Analysis
              </p>
            </div>
          </div>
        </header>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
            Visão geral
          </h2>

          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Gerencie dispositivos e acompanhe as sessões de análise de
            desempenho dos seus jogos Android.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <DeviceStatus />
          </div>

          <aside className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
              Sessões de análise
            </h2>

            <p className="mt-3 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              As ferramentas para captura e análise de desempenho serão
              disponibilizadas nas próximas etapas.
            </p>

            <div className="mt-5 rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Nenhuma sessão iniciada
              </p>

              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Aguardando implementação da captura.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
