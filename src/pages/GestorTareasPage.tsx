import { useState } from 'react';
import HeaderGestorTareas from '../components/HeaderGestorTareas';
import { useTareas, type FiltroEstado } from '../hooks/useTareas';
import { type EstadoTarea, type PrioridadTarea } from '../services/tareasService';

function GestorTareasPage() {
    const [titulo, setTitulo] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [prioridad, setPrioridad] = useState<PrioridadTarea>('media');
    const [estado, setEstado] = useState<EstadoTarea>('pendiente');
    const {
        tareas,
        filtroEstado,
        setFiltroEstado,
        cargando,
        error,
        guardarTarea: guardarTareaHook,
        marcarCompletada,
    } = useTareas();

    async function guardarTarea(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const guardado = await guardarTareaHook(titulo, descripcion, prioridad, estado);

        if (!guardado) {
            return;
        }

        setTitulo('');
        setDescripcion('');
        setPrioridad('media');
        setEstado('pendiente');
    }

    return (
        <>
            <div className="sidebar">
                <HeaderGestorTareas />
            </div>

            <main className="body">
                <section className="panel">
                    <h1>Gestor de tareas</h1>

                    <form className="task-form" onSubmit={guardarTarea}>
                        <input
                            value={titulo}
                            onChange={(event) => setTitulo(event.target.value)}
                            placeholder="Titulo"
                        />

                        <input
                            value={descripcion}
                            onChange={(event) => setDescripcion(event.target.value)}
                            placeholder="Descripcion"
                        />

                        <select value={prioridad} onChange={(event) => setPrioridad(event.target.value as PrioridadTarea)}>
                            <option value="baja">Baja</option>
                            <option value="media">Media</option>
                            <option value="alta">Alta</option>
                        </select>

                        <select value={estado} onChange={(event) => setEstado(event.target.value as EstadoTarea)}>
                            <option value="pendiente">Pendiente</option>
                            <option value="en_progreso">En progreso</option>
                            <option value="completada">Completada</option>
                        </select>

                        <button type="submit">Crear tarea</button>
                    </form>
                </section>

                <section className="panel">
                    <div className="task-header">
                        <h2>Lista de tareas</h2>

                        <select value={filtroEstado} onChange={(event) => setFiltroEstado(event.target.value as FiltroEstado)}>
                            <option value="todos">Todos</option>
                            <option value="pendiente">Pendiente</option>
                            <option value="en_progreso">En progreso</option>
                            <option value="completada">Completada</option>
                        </select>
                    </div>

                    {cargando && <p>Cargando tareas...</p>}
                    {error && <p className="error">{error}</p>}

                    <div className="task-list">
                        {!cargando && tareas.length === 0 && <p>No hay tareas para mostrar.</p>}

                        {tareas.map((tarea) => (
                            <div className="task-item" key={tarea.id}>
                                <div>
                                    <h3>{tarea.titulo}</h3>
                                    <p>Estado: {tarea.estado}</p>
                                    <p>Prioridad: {tarea.prioridad}</p>
                                </div>

                                <button
                                    type="button"
                                    disabled={tarea.estado === 'completada'}
                                    onClick={() => marcarCompletada(tarea)}
                                >
                                    Completar
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </>
    );
}

export default GestorTareasPage;
