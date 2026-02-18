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


function TodoList() {
  const todos = [
    {id: 1, text: "Learn JSX"},
    {id: 2, text: "Understand props"},
    {id:3, text: "Master state & events"}
  ];


  return (
    <div>
      <h2>My React Todos</h2>
      <ul>
        {todos.map((todo)=> 
        <li key={todo.id}>{todo.text}</li>
        )}
      </ul>
    </div>
  );


this is the same as foreach
  {todos.map((todo) =>
    <li>{todo.text}</li>
  )}