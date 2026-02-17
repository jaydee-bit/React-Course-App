function Greeting({name, age}){ //destructuring/ shortway instead of using props.name/props.age
 return (
   <h1 id="greet">
     Hello I am {name}, I am {age} years old.  //{name} = this is where you can put a value 
   </h1>
 );
}


function App() {
  const name = "Jaydee";
  const age = 20;
  const showGreeting = false;
  


  return (
    <div>
      {showGreeting && <Greeting name={"Jaydee"} age={20} />} // {showGreeting && <Greeting/>} this is conditional rendering
      <Greeting name={"Tutis"} age={17} />
      <Greeting name={"Tuts"} age={19} />
    </div>
  );
  
}

//This is a ternary operator in a component
{showGreeting ? (<Greeting name={"Jaydee"} age={20} />) : <button>Click Me</button>}
// if showGreeting is true it renders <Greeting/>       // if false it renders <button>