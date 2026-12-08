
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ConsejoPage() {
  const [consejo, setConsejo] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function cargarConsejo() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/consejo");

      if (!response.ok) {
        throw new Error("Error al consultar la API");
      }

      const data = await response.json();
      setConsejo(data.consejo);
    } catch {
      setError("No se pudo cargar el consejo.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargarConsejo();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <Link href="/" className="text-cyan-400">
        ← Inicio
      </Link>

      <h1 className="text-4xl font-bold mt-10 mb-6">
        Consejos de productividad
      </h1>

      <div className="max-w-xl bg-slate-900 rounded-xl p-8">
        {loading ? (
          <p>Cargando consejo...</p>
        ) : error ? (
          <p className="text-red-400">{error}</p>
        ) : (
          <p className="text-lg text-cyan-300">{consejo}</p>
        )}

        <button
          onClick={cargarConsejo}
          className="mt-6 bg-cyan-500 text-slate-950 font-bold px-5 py-3 rounded-lg"
        >
          Nuevo consejo
        </button>
      </div>
    </main>
  );
}
