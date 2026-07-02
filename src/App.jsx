// import { useState } from "react";

// function App(){
//   // va{r counter=0;
//   const[counter,setCounter]=useState(0);
//   const decrement = ()=>{
//     // counter = counter+1;
//     // console.log(counter);
//     // return counter;
//     // setCounter(counter+1);
//     setCounter(counter-1);
//     console.log(counter);
//   }
//   return(
//     <button onClick={decrement} >
//       This is my counter: {counter}
//       </button>
//   );
// }
//   export default App;




// import { useState } from "react";

// function App() {
//   const [counter, setCounter] = useState(0);

//   const decrement = () => {
//     setCounter(counter - 1);
//   };

//   const reset = () => {
//     setCounter(0);
//   };

//   return (
//     <div>
//       <button onClick={decrement}>Decrement</button>

//       <h2>{counter}</h2>

//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }

// export default App;


import { useState } from "react";

function App() {
  const [counter, setCounter] = useState(0);

  const increment = () => {
    setCounter(counter + 1);
  };

  const decrement = () => {
    setCounter(counter - 1);
  };

  const reset = () => {
    setCounter(0);
  };

  return (
    <div>
      <h2> My Counter: {counter}</h2>

      <button onClick={increment}>Increment</button>

      <button onClick={decrement}>Decrement</button>

      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;