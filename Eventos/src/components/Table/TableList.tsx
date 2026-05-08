import './Tablelist.css';

interface Props {
    id: number;
    nombre: string;
    lugar: string;
    fecha: string;
    precio: number;
    tipo: string;
    futuro: boolean;
    onEditar?: (id: number, nombre: string, lugar: string, fecha: string, precio: number, tipo: string) => void;
    onEliminar?: (id: number) => void;
}

function TableList({ id, nombre, lugar, fecha, precio, tipo, futuro, onEditar, onEliminar }: Props) {
    return (
        <tr>
            <td>{id}</td>
            <td>{nombre}</td>
            <td>{lugar}</td>
            <td>{fecha}</td>
            <td>${Number(precio).toFixed(2)}</td>
            <td>{tipo}</td>
            <td>
                <span className={`badge ${futuro ? 'futuro' : 'pasado'}`}>
                    {futuro ? 'Futuro' : 'Pasado'}
                </span>
            </td>
            <td>
                {onEditar && (
                    <button className="editar" onClick={() => onEditar(id, nombre, lugar, fecha, precio, tipo)}>
                        Editar
                    </button>
                )}
                {onEliminar && (
                    <button className="eliminar" onClick={() => onEliminar(id)}>
                        Eliminar
                    </button>
                )}
            </td>
        </tr>
    )
}

export default TableList;
