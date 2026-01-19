import React from 'react';
import photoOff from './assets/photo-off.svg';

// Recebemos o objeto "movie" como propriedade
const MovieCard = ({ movie }) => {
       return (
              <div className='bg-gray-800 shadow-md rounded-2xl p-4 h-full w-full flex flex-col justify-between'>
                     {movie.Poster ?
                            <img
                                   src={movie.Poster}
                                   alt={movie.Title}
                                   className='w-full h-auto rounded-xl mb-4 object-cover'

                                   onError={(e) => {
                                          e.target.onerror = null;
                                          e.target.src = photoOff; 
                                   }}
                            />
                            :
                            <img src={photoOff}>
                            </img>
                     }
                     <h3>{movie.Title}</h3>

              </div>
       );
}

export default MovieCard;