
import { NextResponse } from "next/server";

export async function GET() {
  const consejos = [
    "Divide tus grandes objetivos en pequeñas tareas.",
    "Prioriza las actividades más importantes.",
    "Organiza tu tiempo y evita distracciones.",
    "Mantén la constancia para alcanzar tus metas."
  ];

  const consejo = consejos[
    Math.floor(Math.random() * consejos.length)
  ];

  return NextResponse.json({
    success: true,
    consejo: consejo,
    fecha: new Date().toLocaleDateString("es-SV")
  });
}
