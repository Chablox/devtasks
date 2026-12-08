
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Contacto() {
  const [mensaje, setMensaje] = useState("");

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <Link href="/" className="text-cyan-400">← Volver al inicio</Link>
      <h1 className="text-4xl font-bold mt-10 mb-6">Contacto</h1>
      <p className="text-slate-400 mb-6">Envíanos tus comentarios.</p>

      <form onSubmit={(e) => {
        e.preventDefault();
        alert("Mensaje registrado correctamente");
        setMensaje("");
      }} className="max-w-lg bg-slate-900 p-6 rounded-xl">
        <label className="block mb-3">Tu mensaje</label>
        <textarea
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          required
          className="w-full p-3 bg-slate-800 rounded-lg mb-4"
          rows={5}
          placeholder="Escribe aquí..."
        />
        <button className="bg-cyan-500 text-slate-950 font-bold px-6 py-3 rounded-lg">
          Enviar mensaje
        </button>
      </form>
    </main>
  );
}
