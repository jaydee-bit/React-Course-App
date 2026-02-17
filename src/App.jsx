import { useState } from 'react';
import './App.css'


function App() {
  const [name, setName] = useState("");

  function handleChange(event){ 
    const value = event.target.value;
    setName(value);
  }


  return (
    <div>
      <input type='text' placeholder='Name...' onChange={handleChange}/>
      <h1>{name}</h1>
    </div>
  );
  
}


//COMPONENT = function that returns JSX

export default App;
