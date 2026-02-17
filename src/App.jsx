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
  const [showGreeting, setShowGreeting] = useState(false);
  
  function toggleGreeting(){
    setShowGreeting(!showGreeting);
  }


  return (
    <div>
      <button onClick={toggleGreeting}>Show Greeting</button>
      {showGreeting && <Greeting name={"Jaydee"} age={20} />}
      
    </div>
  );
  
}


//COMPONENT = function that returns JSX

export default App;
