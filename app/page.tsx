
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("devtasks");
    if (saved) setTasks(JSON.parse(saved));
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem("devtasks", JSON.stringify(tasks));
    }
  }, [tasks, loading]);

  function addTask() {
    if (!newTask.trim()) return;
    setTasks([...tasks, {
      id: Date.now(),
      title: newTask,
      completed: false
    }]);
    setNewTask("");
  }

  function toggleTask(id: number) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex flex-wrap justify-between items-center px-8 py-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-cyan-400">DevTasks.</h1>
        <div className="flex gap-6 text-slate-300">
          <Link href="/">Inicio</Link>
          <Link href="/tareas">Tareas</Link>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/contacto">Contacto</Link>
        </div>
      </nav>

      <section className="max-w-5xl mx-auto px-6 py-20">
        <p className="text-cyan-400 font-semibold mb-4">PRODUCTIVIDAD INTELIGENTE</p>
        <h2 className="text-5xl md:text-6xl font-bold mb-6">
          Organiza tus tareas.<br />
          <span className="text-cyan-400">Alcanza tus metas.</span>
        </h2>
        <p className="text-slate-400 text-lg mb-10">
          Administra tus actividades y mejora tu productividad con DevTasks.
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-xl font-bold mb-5">Mi lista de tareas</h3>

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
              placeholder="Escribe una nueva tarea..."
              className="flex-1 p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-cyan-400"
            />
            <button onClick={addTask}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-3 rounded-lg">
              Agregar tarea
            </button>
          </div>

          {loading ? (
            <p className="text-slate-400">Cargando tareas...</p>
          ) : tasks.length === 0 ? (
            <p className="text-slate-400">Todavía no tienes tareas. ¡Agrega una!</p>
          ) : (
            <div className="space-y-3">
              {tasks.map(task => (
                <div key={task.id} className="flex items-center justify-between bg-slate-800 p-4 rounded-lg gap-3">
                  <label className="flex items-center gap-3 flex-1 cursor-pointer">
                    <input type="checkbox" checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                      className="w-5 h-5 accent-cyan-400" />
                    <span className={task.completed ? "line-through text-slate-500" : ""}>
                      {task.title}
                    </span>
                  </label>
                  <button onClick={() => deleteTask(task.id)}
                    className="text-red-400 hover:text-red-300">Eliminar</button>
                </div>
              ))}
            </div>
          )}
          <p className="text-slate-500 text-sm mt-6">
            {tasks.filter(t => t.completed).length} de {tasks.length} tareas completadas
          </p>
        </div>
      </section>

      <footer className="text-center py-8 border-t border-slate-800 text-slate-500">
        © 2026 DevTasks | Desarrollado con Next.js 16
      </footer>
    </main>
  );
}
