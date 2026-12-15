import React from 'react';
import { Routes, Route, NavLink } from 'react-router';
import Navbar from './views/components/navbar';

import Home from './views/pages/Home';
import Story from './views/pages/Story';
import Contact from './views/pages/Contact';
import Service from './views/pages/Service';


function App() {    
  return (    
      <div>
        <Navbar />
          
       
          
                 <Routes>
                    <Route path='/' element={<Home/>}></Route>
                    <Route path='/Service' element={<Service/>}></Route>
                    <Route path='/Story' element={<Story/>}></Route>
                    <Route path='/Contact' element={<Contact/>}></Route>
             </Routes>
        
             
          
          
      </div>
  )
  }

  export default App
