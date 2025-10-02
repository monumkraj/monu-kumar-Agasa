import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Herofile from './Herofile';
import Form from './Form';

import './App.css';
import Playbtn from './Playbtn';

function App() {
  return (

    <div className="app-container position-relative">
    
      {/* 🔹 Background Animation */}
  <div className='ckground-container ba position-relative'>
   <div className="background-animation position-absolute  w-100 h-100">
        <Herofile />  
      </div>
      </div>
   <div className='form-overlay play-btn position-absolute top-50 start-50 translate-middle'>
       <Playbtn/>
   </div>
      {/* 🔹 Overlay Content */}
      <div className="form-overlay position-absolute top-50 start-50 translate-middle">
        <Form />
         
      </div>
    </div>
  );
}

export default App;
