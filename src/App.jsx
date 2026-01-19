import { useEffect, useState } from 'react'
import './App.css'
import Header from './Header.jsx'
import Search from './Search.jsx'
import Display from './Display.jsx'

const App = () => {

  async function searchMovies(titulo) {

    if (!titulo) return;

    const api_key = import.meta.env.VITE_API_KEY;
    const url = `https://www.omdbapi.com/?apikey=${api_key}&page=1&s=${titulo}`;

    try {
      const resposta = await fetch(url);
      const dados = await resposta.json();
      if (dados.Search) {
        console.log(dados);
        setMovies(dados.Search);
      }
    } catch (error) {
      console.error(`Erro na busca dos filmes: ${error}`);
    }



  }

  const [movies, setMovies] = useState([]);

  // useEffect(() => {
  //   searchMovies("");
  // }, []);

  return (
    <div className='bg-gray-900 text-white min-h-screen'>
      <Header />
      <Search onSearch={searchMovies} />
      <Display movies={movies} />
    </div>


  )
}

export default App
