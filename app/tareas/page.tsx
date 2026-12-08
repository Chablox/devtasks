
import Link from "next/link";

export default function Tareas() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <Link href="/" className="text-cyan-400">← Volver al inicio</Link>
      <h1 className="text-4xl font-bold mt-10 mb-6">Gestión de tareas</h1>
      <p className="text-slate-400">
        Organiza, administra y completa tus actividades desde DevTasks.
      </p>
      <div className="mt-8 bg-slate-900 p-8 rounded-xl">
        <h2 className="text-xl font-bold text-cyan-400">Tu productividad</h2>
        <p className="mt-3 text-slate-300">
          Utiliza el panel principal para agregar, completar y eliminar tareas.
        </p>
      </div>
    </main>
  );
}
