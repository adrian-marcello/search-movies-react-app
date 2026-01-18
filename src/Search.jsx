import React, { useState } from 'react';

const Search = () => {

       const [busca, setBusca] = useState("");

       return (
              <div className='flex justify-center align-middle h-16'>
                     <div className='bg-violet-900 rounded-full w-3/4 transition-colors flex justify-center align-middle'>
                            <input
                                   className='w-full rounded-full p-4 focus:outline-none focus:ring-2 focus:ring-violet-500
                                   shadow-xl '
                                   value={busca}
                                   onChange={(e) => setBusca(e.target.value)} />

                     </div>
              </div>
              
       );
}

export default Search;