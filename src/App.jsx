import { useState } from 'react'
import Greeting from './components/Greating'
import GreetingF from './components/GreatingF'
// App.jsx
import Card from "./components/Card";

function App() {
  const cardsData = [
    { id: 1, name: "React", description: "A JavaScript library for building UIs" },
    { id: 2, name: "Vue", description: "The progressive JavaScript framework" },
    { id: 3, name: "Angular", description: "A TypeScript-based web application framework" },
  ];

  return (
    <div>
      {cardsData.map((card) => (
        <Card 
          key={card.id} 
          name={card.name} 
          description={card.description} 
        />
      ))}
    </div>
  );
}

export default App;


// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <Greeting/>,
//     <GreetingF/>
//   )
// }

// export default App

