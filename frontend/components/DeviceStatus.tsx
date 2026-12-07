
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  getCurrentDevice,
  type AndroidDevice,
} from "../services/api";

type DeviceStatusState = {
  device: AndroidDevice | null;
  loading: boolean;
  error: string | null;
};

export default function DeviceStatus() {
  const [status, setStatus] = useState<DeviceStatusState>({
    device: null,
    loading: true,
    error: null,
  });

  const requestInProgress = useRef(false);
  const isMounted = useRef(false);

  // Initial device query.
  useEffect(() => {
    isMounted.current = true;

    if (!requestInProgress.current) {
      requestInProgress.current = true;

      void getCurrentDevice()
        .then((response) => {
          if (isMounted.current) {
            setStatus({
              device: response.connected ? response.device : null,
              loading: false,
              error: null,
            });
          }
        })
        .catch((error: unknown) => {
          if (isMounted.current) {
            setStatus({
              device: null,
              loading: false,
              error:
                error instanceof Error
                  ? error.message
                  : "Unable to retrieve device information.",
            });
          }
        })
        .finally(() => {
          requestInProgress.current = false;
        });
    }

    return () => {
      isMounted.current = false;
    };
  }, []);

  // Manual device refresh.
  const refreshDevice = useCallback(() => {
    if (requestInProgress.current) {
      return;
    }

    requestInProgress.current = true;

    setStatus((current) => ({
      ...current,
      loading: true,
      error: null,
    }));

    void getCurrentDevice()
      .then((response) => {
        if (isMounted.current) {
          setStatus({
            device: response.connected ? response.device : null,
            loading: false,
            error: null,
          });
        }
      })
      .catch((error: unknown) => {
        if (isMounted.current) {
          setStatus({
            device: null,
            loading: false,
            error:
              error instanceof Error
                ? error.message
                : "Unable to retrieve device information.",
          });
        }
      })
      .finally(() => {
        requestInProgress.current = false;
      });
  }, []);

  const { device, loading, error } = status;

  const isReady =
    device !== null &&
    device.state === "device" &&
    device.authorized;

  return (
    <section className="w-full rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Dispositivo Android
          </h2>

          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Status da conexão ADB
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            loading
              ? "bg-blue-100 text-blue-700"
              : isReady
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
          }`}
        >
          {loading
            ? "Verificando..."
            : isReady
              ? "Conectado"
              : "Indisponível"}
        </span>
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={refreshDevice}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <svg
            className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4v5h5M20 20v-5h-5M5.6 9A7 7 0 0 1 18 6l2 3M18.4 15A7 7 0 0 1 6 18l-2-3"
            />
          </svg>

          {loading ? "Atualizando..." : "Atualizar conexão"}
        </button>
      </div>

      {loading && !device ? (
        <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
          Consultando dispositivo Android...
        </p>
      ) : error ? (
        <div
          role="alert"
          className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950 dark:text-red-300"
        >
          <p className="font-medium">
            Não foi possível consultar o dispositivo.
          </p>
          <p className="mt-1">{error}</p>
        </div>
      ) : device ? (
        <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-zinc-500 dark:text-zinc-400">
              Modelo
            </dt>
            <dd className="mt-1 font-medium text-zinc-900 dark:text-white">
              {device.model ?? "Não informado"}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-zinc-500 dark:text-zinc-400">
              Número de série
            </dt>
            <dd className="mt-1 break-all font-mono text-sm text-zinc-900 dark:text-white">
              {device.serial}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-zinc-500 dark:text-zinc-400">
              Produto
            </dt>
            <dd className="mt-1 font-medium text-zinc-900 dark:text-white">
              {device.product ?? "Não informado"}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-zinc-500 dark:text-zinc-400">
              Estado ADB
            </dt>
            <dd className="mt-1 font-medium text-zinc-900 dark:text-white">
              {device.state}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-zinc-500 dark:text-zinc-400">
              Autorização USB
            </dt>
            <dd className="mt-1 font-medium text-zinc-900 dark:text-white">
              {device.authorized ? "Autorizado" : "Não autorizado"}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-zinc-500 dark:text-zinc-400">
              Disponibilidade para testes
            </dt>
            <dd className="mt-1 font-medium text-zinc-900 dark:text-white">
              {isReady ? "Pronto" : "Não disponível"}
            </dd>
          </div>
        </dl>
      ) : (
        <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
          Nenhum dispositivo disponível para consulta.
        </p>
      )}
    </section>
  );
}
