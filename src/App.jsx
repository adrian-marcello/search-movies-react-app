import { useEffect, useState } from 'react'
import './App.css'
import Header from './Header.jsx'
import Search from './Search.jsx'

const App = () => {

  async function searchMovies(titulo) {

    if (!titulo) return;

    const api_key = import.meta.env.VITE_API_KEY;
    const url = `http://www.omdbapi.com/?apikey=${api_key}&page=1&s=${titulo}`;

    try {
      const resposta = await fetch(url);
      const dados = await resposta.json();
      if (dados.Search) {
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
    <div className='bg-gray-900 text-white h-screen'>
      <Header />
      <Search onSearch={searchMovies} />
      {/* 
      <Display>
        <Card />
      </Display> */}
    </div>


  )
}

export default App
