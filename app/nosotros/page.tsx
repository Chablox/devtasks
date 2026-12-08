
import Link from "next/link";

export default function Nosotros() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <Link href="/" className="text-cyan-400">← Volver al inicio</Link>
      <h1 className="text-4xl font-bold mt-10 mb-6">Sobre DevTasks</h1>
      <p className="text-slate-400 max-w-2xl leading-8">
        DevTasks es una aplicación web diseñada para facilitar la
        organización personal y mejorar la productividad mediante
        herramientas digitales sencillas y eficientes.
      </p>
      <div className="mt-8 bg-slate-900 p-8 rounded-xl">
        <h2 className="text-xl font-bold text-cyan-400">Nuestra misión</h2>
        <p className="mt-3 text-slate-300">
          Ayudar a las personas a organizar sus actividades y alcanzar sus objetivos.
        </p>
      </div>
    </main>
  );
}
