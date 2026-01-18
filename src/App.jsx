import { useEffect, useState } from 'react'
import './App.css'
import Header from './Header.jsx'
import Search from './Search.jsx'

const App = () => {

  async function searchMovies(titulo) {

    const api_key = import.meta.env.VITE_API_KEY;

  }

  console.log("Minha chave é: ", );

  return (
    <div className='bg-gray-900 text-white h-screen'>
      <Header />
      <Search />
      {/* 
      <Display>
        <Card />
      </Display> */}
    </div>


  )
}

export default App
