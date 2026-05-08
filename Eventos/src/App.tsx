import './App.css';
import { useState } from 'react';
import { TableList, Formulario } from './components';
import { useEventos } from './hooks';

interface Evento {
    id: number;
    nombre: string;
    lugar: string;
    fecha: string;
    precio: number;
    tipo: string;
}

const FILTER_TIPOS = ['Todos', 'Concierto', 'Festival', 'Show']

function App() {
    const { eventos, insertar, actualizar, eliminar } = useEventos();
    const [editData, setEditData] = useState<Evento | null>(null);
    const [filtroTipo, setFiltroTipo] = useState('Todos');
    const [filtroEstado, setFiltroEstado] = useState('Todos');

    const hoy = new Date().toISOString().split('T')[0];
    const esFuturo = (fecha: string) => fecha >= hoy;
    const totalFuturos = eventos.filter(e => esFuturo(e.fecha)).length;

    const eventosFiltrados = eventos.filter(e => {
        const tipoOk = filtroTipo === 'Todos' || e.tipo === filtroTipo;
        const estadoOk =
            filtroEstado === 'Todos' ||
            (filtroEstado === 'Futuros' && esFuturo(e.fecha)) ||
            (filtroEstado === 'Pasados' && !esFuturo(e.fecha));
        return tipoOk && estadoOk;
    });

    const modoEdicion = (id: number, nombre: string, lugar: string, fecha: string, precio: number, tipo: string) => {
        setEditData({ id, nombre, lugar, fecha, precio, tipo });
    }

    const cancelarEdicion = () => {
        setEditData(null);
    }

    return (
        <div className="app-container">
            <h1>Gestión de Eventos</h1>

            <Formulario
                insertar={insertar}
                actualizar={actualizar}
                editData={editData}
                onCancelar={cancelarEdicion}
            />

            <div className="controles">
                <div className="filtros">
                    <div className="filtro-grupo">
                        <span className="filtro-label">Tipo:</span>
                        {FILTER_TIPOS.map(t => (
                            <button
                                key={t}
                                className={`filtro-btn ${filtroTipo === t ? 'activo' : ''}`}
                                onClick={() => setFiltroTipo(t)}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                    <div className="filtro-grupo">
                        <span className="filtro-label">Estado:</span>
                        {['Todos', 'Futuros', 'Pasados'].map(e => (
                            <button
                                key={e}
                                className={`filtro-btn ${filtroEstado === e ? 'activo' : ''}`}
                                onClick={() => setFiltroEstado(e)}
                            >
                                {e}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="contador">
                    Eventos próximos: <span>{totalFuturos}</span>
                </div>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Lugar</th>
                        <th>Fecha</th>
                        <th>Precio</th>
                        <th>Tipo</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {eventosFiltrados.map((evento) => (
                        <TableList
                            key={evento.id}
                            id={evento.id}
                            nombre={evento.nombre}
                            lugar={evento.lugar}
                            fecha={evento.fecha}
                            precio={evento.precio}
                            tipo={evento.tipo}
                            futuro={esFuturo(evento.fecha)}
                            onEditar={modoEdicion}
                            onEliminar={eliminar}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default App
