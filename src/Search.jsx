import React, { useState } from 'react';
import searchIcon from './assets/search.svg';

const Search = ({ onSearch }) => {

       const [busca, setBusca] = useState("");

       const handleKeyDown = (event) => {
              if (event.key === 'Enter') {
                     onSearch(busca);
              }
       };

       return (
              <div className='flex justify-center items-center h-16'>
                     <div className='grid grid-cols-[1fr_auto] items-center w-full sm:w-3/4 rounded-full bg-violet-900 px-4 py-2 shadow-xl 
                            focus-within:ring-2 focus-within:ring-violet-500 transition-all'>

                            <input
                                   className='w-full bg-transparent text-white placeholder-gray-300 focus:outline-none'
                                   value={busca}
                                   onChange={(e) => setBusca(e.target.value)}
                                   placeholder="Buscar..."
                                   onKeyDown={handleKeyDown}
                            />

                            {/* 3. O ícone fica na segunda coluna do Grid, naturalmente ao lado */}
                            <img
                                   src={searchIcon}
                                   className='w-6 h-6 text-gray-400 ml-2 cursor-pointer'
                                   alt="Search"
                                   onClick={() => onSearch(busca)}
                            />
                     </div>
              </div>

       );
}

export default Search;