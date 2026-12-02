import React, { useEffect, useState } from 'react'
import Modal from './Modal';


export default function Form() {
    const [imagen, setImagen] = useState("");
    const [busqueda, setBusqueda] = useState('');
    const [resultado, setResultado] = useState(null);
    const [movimientos, setMovimientos] = useState([]);
    const [aleatorio, setAleatorio] = useState(false);
    const [abierto, setAbierto] = useState(false);
    const [tipo, setTipo] = useState([]);
    const [species, setSpecies] = useState('');
    const getaleatorio = async() => { 
    const requestOptions = {
        
        method: "GET",
        redirect: "follow"
        };
        let al=Math.floor(Math.random() * 150) + 1;

        await fetch("https://pokeapi.co/api/v2/pokemon/"+al, requestOptions)
        .then((response) => response.json())
        .then((result) => {
            console.log(result)
            setResultado(result)
            // setMovimientos(resultado.moves.map((move) => move.move.name));
            setMovimientos(result.moves.map((item) => item.move.name));
            setTipo(result.types.map((item) => item.type.name));
            setSpecies(result.species.name);
            setImagen(result.sprites?.front_default || result.sprites?.front_default || "");

        })
        .catch((error) => console.error(error));
     }
    const  buscar = async (bus) => { 
        const requestOptions = {
        method: "GET",
        redirect: "follow"
        };

        await fetch("https://pokeapi.co/api/v2/pokemon/"+busqueda, requestOptions)
        .then((response) => response.json())
        .then((result) => {
            console.log(result)
            setResultado(result)
            setMovimientos(result.moves.map((item) => item.move.name));
            setTipo(result.types.map((item) => item.type.name));
            setSpecies(result.species.name);
            setImagen(result.sprites?.front_default || result.sprites?.front_default || "");
        })
        .catch((error) => console.error(error));
    }
    useEffect(() => {
        if (busqueda) {
            buscar(busqueda);
        }}, [busqueda]);
    
    useEffect(() => {
    if (aleatorio) {

        getaleatorio();
    }
    setAleatorio(false);
    }, [aleatorio]);

  return (
    <div>
        
        
        <form onSubmit={buscar}>
            <input 
                type="text" 
                placeholder='Buscar Pokemon' 
                value={busqueda} 
                onChange={(e) => setBusqueda(e.target.value)} 
            />
            <button type='button' onClick={() => setAleatorio(true)}>Aleatorio</button>
        </form>
            <h3>{resultado ? `Resultado: ${resultado.name}` : 'Ingrese un nombre de Pokémon'}</h3>
            {imagen ? (
        <div style={{ marginBottom: "12px" }}>
          <img
            src={imagen}
            alt={
              resultado?.name ? `Sprite de ${resultado.name}` : "Sprite de Pokémon"
            }
            style={{
              width: "96px",
              height: "96px",
              imageRendering: "pixelated",
            }}
          />
        </div>
        
      ): null}

    <p>
        <button className="btn-solid theme-primary" type="button" data-bs-toggle="collapse" data-bs-target="#collapseWidthExample" aria-expanded="false" aria-controls="collapseWidthExample" onClick={() => setAbierto((prev) => !prev)}>
            más información
        </button>
    </p>
            <Modal
            imagen={imagen}
            resultado={resultado}
            movimientos={movimientos}
            tipo={tipo}
            species={species}
            abierto={abierto}
            onClose={() => setAbierto(false)}
            titulo={resultado ? `Movimientos de ${resultado.name}` : "Movimientos"}
            ></Modal>
    </div>
    
  )
}
