export type EstadoTarea = 'pendiente' | 'en_progreso' | 'completada';
export type PrioridadTarea = 'baja' | 'media' | 'alta';

export interface Tarea {
  id: string;
  codigo: string;
  titulo: string;
  descripcion: string;
  estado: EstadoTarea;
  prioridad: PrioridadTarea;
  fechaCreacion: string;
}

export interface CrearTareaRequest {
  titulo: string;
  descripcion: string;
  prioridad: PrioridadTarea;
  estado: EstadoTarea;
}

export interface TareasRespuesta {
  tareas: Tarea[];
  conMock: boolean;
}

const API_URL = '/api/tareas';

let tareasMock: Tarea[] = [
  {
    id: '1',
    codigo: 'TAREA1',
    titulo: 'Revisar backend',
    descripcion: 'Validar migraciones y conexion a base de datos',
    estado: 'pendiente',
    prioridad: 'alta',
    fechaCreacion: new Date().toISOString(),
  },
  {
    id: '2',
    codigo: 'TAREA2',
    titulo: 'Crear interfaz',
    descripcion: 'Mostrar tareas desde React',
    estado: 'en_progreso',
    prioridad: 'media',
    fechaCreacion: new Date().toISOString(),
  },
];

function crearCodigo() {
  return `T${Date.now().toString().slice(-9)}`;
}

function normalizarTarea(tarea: any): Tarea {
  return {
    id: String(tarea.id ?? tarea.Id),
    codigo: String(tarea.codigo ?? tarea.Codigo ?? ''),
    titulo: String(tarea.titulo ?? tarea.Titulo ?? ''),
    descripcion: String(tarea.descripcion ?? tarea.Descripcion ?? ''),
    estado: (tarea.estado ?? tarea.Estado ?? 'pendiente') as EstadoTarea,
    prioridad: (tarea.prioridad ?? tarea.Prioridad ?? 'media') as PrioridadTarea,
    fechaCreacion: String(tarea.fechaCreacion ?? tarea.FechaCreacion ?? new Date().toISOString()),
  };
}

export async function obtenerTareas(estado: string): Promise<TareasRespuesta> {
  try {
    const query = estado && estado !== 'todos' ? `?estado=${estado}` : '';
    const respuesta = await fetch(`${API_URL}${query}`);

    if (!respuesta.ok) {
      throw new Error('No se pudo obtener la lista de tareas');
    }

    const data = await respuesta.json();
    return {
      tareas: data.map(normalizarTarea),
      conMock: false,
    };
  } catch {
    const tareas = estado && estado !== 'todos'
      ? tareasMock.filter((tarea) => tarea.estado === estado)
      : tareasMock;

    return {
      tareas,
      conMock: true,
    };
  }
}

export async function crearTarea(request: CrearTareaRequest): Promise<Tarea> {
  const nuevaTarea = {
    ...request,
    codigo: crearCodigo(),
  };

  try {
    const respuesta = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(nuevaTarea),
    });

    if (!respuesta.ok) {
      throw new Error('No se pudo crear la tarea');
    }

    const data = await respuesta.json();
    return normalizarTarea(data);
  } catch {
    const tareaMock: Tarea = {
      id: crypto.randomUUID(),
      ...nuevaTarea,
      fechaCreacion: new Date().toISOString(),
    };

    tareasMock = [tareaMock, ...tareasMock];
    return tareaMock;
  }
}

export async function completarTarea(tarea: Tarea): Promise<Tarea> {
  const tareaCompletada: Tarea = {
    ...tarea,
    estado: 'completada',
    descripcion: tarea.descripcion || 'Tarea completada',
  };

  try {
    const respuesta = await fetch(`${API_URL}/${tarea.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(tareaCompletada),
    });

    if (!respuesta.ok) {
      throw new Error('No se pudo actualizar la tarea');
    }

    return tareaCompletada;
  } catch {
    tareasMock = tareasMock.map((item) => item.id === tarea.id ? tareaCompletada : item);
    return tareaCompletada;
  }
}
