import React, { useState } from 'react';
import MovieCard from './MovieCard.jsx'

const Display = ({ movies }) => {
       return (
              <div className='grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 p-4 sm:p-8'>
                     {
                            movies.length ?
                            movies.map(movie => 
                                   <MovieCard key={movie.imdbID} movie={movie}/>
                            )
                            :
                            <div className='col-span-4 flex justify-center items-center'>
                                   <p className=''>Nenhum filme encontrado ainda! Tente buscar "The Secret Agent".</p>
                            </div>
                     }

              </div>
       );
}

export default Display;