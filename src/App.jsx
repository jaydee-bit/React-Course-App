import { useEffect, useState } from 'react'
import './App.css'


export default function App(){
const [showCounter, setShowCounter] = useState(false);

//Mounting -> Updating -> Unmounting

  return (
    <div>
      <button onClick={() => setShowCounter(!showCounter)}>{""}Show Counter</button>
      {showCounter && ( <Counter/> )}
    </div>
  );
}

function Counter(){
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component Mounted!");

    return() => {
      console.log("Component Unmounted");
    }
  }, []);

  useEffect(()=>{
    console.log("Component Updated!");
  }, [count]);

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}