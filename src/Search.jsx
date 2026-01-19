import React, { useState } from 'react';
import searchIcon from './assets/search.svg';

const Search = ({ onSearch }) => {
       const [busca, setBusca] = useState("");

       const handleSubmit = (e) => {
              e.preventDefault();
              onSearch(busca);

              document.activeElement.blur();
       }

       return (
              <div className='flex justify-center items-center h-16 mt-8 w-full px-4'>
                     <form
                            onSubmit={handleSubmit}
                            className='grid grid-cols-[1fr_auto] items-center w-full sm:w-3/4 rounded-full bg-violet-900 px-4 py-2 shadow-xl focus-within:ring-2 focus-within:ring-violet-500 transition-all'
                     >

                            <input
                                   type="search"
                                   className='w-full bg-transparent text-white placeholder-gray-300 focus:outline-none'
                                   value={busca}
                                   onChange={(e) => setBusca(e.target.value)}
                                   placeholder="Buscar..."
                            />

                            <button type="submit" className='flex items-center justify-center'>
                                   <img
                                          src={searchIcon}
                                          className='w-6 h-6 text-gray-400 ml-2 cursor-pointer'
                                          alt="Search"
                                   />
                            </button>
                     </form>
              </div>
       );
}

export default Search;