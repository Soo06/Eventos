import { useState, useEffect } from 'react'
import './Formulario.css';

const TIPOS = ['Concierto', 'Festival', 'Show', 'Teatro', 'Deportivo', 'Conferencia', 'Exposición']

function Formulario({ insertar, actualizar, editData, onCancelar }) {
    const [nombre, setNombre] = useState('')
    const [lugar, setLugar] = useState('')
    const [fecha, setFecha] = useState('')
    const [precio, setPrecio] = useState('')
    const [tipo, setTipo] = useState(TIPOS[0])

    useEffect(() => {
        if (editData) {
            setNombre(editData.nombre)
            setLugar(editData.lugar)
            setFecha(editData.fecha)
            setPrecio(editData.precio)
            setTipo(editData.tipo)
        }
    }, [editData])

    const limpiar = () => {
        setNombre('')
        setLugar('')
        setFecha('')
        setPrecio('')
        setTipo(TIPOS[0])
    }

    const manejarSubmit = (e) => {
        e.preventDefault()
        if (editData) {
            actualizar(editData.id, nombre, lugar, fecha, parseFloat(precio), tipo)
            onCancelar()
        } else {
            insertar(nombre, lugar, fecha, parseFloat(precio), tipo)
        }
        limpiar()
    }

    const manejarCancelar = () => {
        limpiar()
        onCancelar()
    }

    return (
        <div>
            <form onSubmit={manejarSubmit}>
                <input
                    type="text"
                    placeholder="Nombre del evento"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Lugar / sede"
                    value={lugar}
                    onChange={(e) => setLugar(e.target.value)}
                    required
                />
                <input
                    type="date"
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                    required
                />
                <input
                    type="number"
                    placeholder="Precio (0 = gratuito)"
                    value={precio}
                    min="0"
                    step="0.01"
                    onChange={(e) => setPrecio(e.target.value)}
                    required
                />
                <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                    {TIPOS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                    ))}
                </select>
                <button type="submit">{editData ? 'Actualizar' : 'Guardar'}</button>
                {editData && <button type="button" onClick={manejarCancelar}>Cancelar</button>}
            </form>
        </div>
    )
}

export default Formulario
