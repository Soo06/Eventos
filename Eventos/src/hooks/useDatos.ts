import { useEffect, useState } from "react";
import { supabase } from "../utils/supabase";

function useDatos() { 
    //Definimos el estado inicial de los datos como un array vacío
    const [datos, setDatos] = useState([]);
    
    //Creamos una funcion para llamar a la base de datos
    const traer = async () => {
        //Esperamos la respuesta de la consulta (select)
        const {data} = await supabase.from('usuario').select()
        if (data){
            setDatos(data)
        }
    }

    const insertar = async (nombre, telefono) => { 
        try{
            const {error} = await supabase.from('usuario').insert({nombre, telefono})
            if (error) {
                console.error(error);
            }
            await traer();
        }
        catch(error){
            console.error(error);
        }
        
    }
    
    const actualizar = async (id, nombre, telefono) => {
        try{
            const {error} = await supabase.from('usuario').update({nombre, telefono}).eq('id', id)
            if (error) {
                console.error(error);
            }
            await traer();
        }
        catch(error){
            console.error(error);
        }
    }

    const eliminar = async (id) => {
        try{
            const {error} = await supabase.from('usuario').delete().eq('id', id)
            if (error) {
                console.error(error);
            }
            await traer();
        }
        catch(error){
            console.error(error);
        }
    }

    useEffect(() => {
        traer()
    }, [])
    return{
        datos,
        traer,
        insertar,
        actualizar,
        eliminar
    }
}

export default useDatos;