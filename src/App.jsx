import { useState } from 'react';
import './App.css'

function Greeting({name, age}){ //destructuring/ shortway instead of using props.name/props.age
 return (
   <h1 id="greet">
     Hello I am {name}, I am {age} years old.
   </h1>
 );
}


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
