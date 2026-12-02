import React, { useEffect, useState } from 'react'


export default function Form() {
    const [busqueda, setBusqueda] = useState('');
    const [resultado, setResultado] = useState(null);
    const [movimientos, setMovimientos] = useState([]);
    const [aleatorio, setAleatorio] = useState(false);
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
            setMovimientos(resultado.moves.map((move) => move.move.name));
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
            setMovimientos(resultado.moves.map((move) => move.move.name));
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

        <div class="row">
            <div class="sm:col-6 mb-3 sm:mb-0">
                <div class="card">
                <div class="card-body">
                    <h4 class="card-title"><h1>PokeAPI Form</h1></h4>
                    <p><h3>{resultado ? `Resultado: ${resultado.name}` : 'Ingrese un nombre de Pokémon'}</h3></p>
                    <p>
                        
                    </p>
                    <p class="card-text"><h4>{movimientos.length > 0 ? `Movimientos: ${movimientos.join(', ')}` : ''}</h4></p>
                    <a href="#" class="btn-solid theme-primary">Go somewhere</a>
                </div>
                </div>
            </div>
        </div>
        
        
        <form onSubmit={buscar}>
            <input 
                type="text" 
                placeholder='Buscar Pokemon' 
                value={busqueda} 
                onChange={(e) => setBusqueda(e.target.value)} 
            />
            <button type='submit'>Buscar</button>
            <button type='button' onClick={() => setAleatorio(true)}>Aleatorio</button>
        </form>
    </div>
    
  )
}
