import { useEffect, useState } from 'react';
import {
  completarTarea,
  crearTarea,
  obtenerTareas,
  type EstadoTarea,
  type PrioridadTarea,
  type Tarea,
} from '../services/tareasService';

export type FiltroEstado = EstadoTarea | 'todos';

export function useTareas() {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [filtroEstado, setFiltroEstado] = useState<FiltroEstado>('todos');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    cargarTareas();
  }, [filtroEstado]);

  async function cargarTareas() {
    setCargando(true);
    setError('');

    const respuesta = await obtenerTareas(filtroEstado);

    if (respuesta.conMock) {
      setError('No se pudo conectar con la API. Se estan usando datos mock.');
    }

    setTareas(respuesta.tareas);
    setCargando(false);
  }

  async function guardarTarea(
    titulo: string,
    descripcion: string,
    prioridad: PrioridadTarea,
    estado: EstadoTarea,
  ) {
    if (!titulo.trim()) {
      setError('El titulo es obligatorio.');
      return false;
    }

    const tareaCreada = await crearTarea({
      titulo: titulo.trim(),
      descripcion: descripcion.trim() || 'Sin descripcion',
      prioridad,
      estado,
    });

    if (filtroEstado === 'todos' || filtroEstado === tareaCreada.estado) {
      setTareas((tareasActuales) => [tareaCreada, ...tareasActuales]);
    }

    setError('');
    return true;
  }

  async function marcarCompletada(tarea: Tarea) {
    const tareaCompletada = await completarTarea(tarea);

    setTareas((tareasActuales) =>
      tareasActuales.map((item) => item.id === tarea.id ? tareaCompletada : item)
    );
  }

  return {
    tareas,
    filtroEstado,
    setFiltroEstado,
    cargando,
    error,
    guardarTarea,
    marcarCompletada,
  };
}
