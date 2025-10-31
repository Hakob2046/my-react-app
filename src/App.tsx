import { useState } from 'react'
import Greeting from './components/Greating'
import GreetingF from './components/GreatingF'
import Card from "./components/Card";
import { UserList} from './components/UserList/Index';
// import MyFormWithUseState from './MyFormWhithUsestate';
// import MyFormwhithHook from './MyFormwhithHook';

// function App() {
//   // const cardsData = [
//   //   { id: 1, name: "React", description: "A JavaScript library for building UIs" },
//   //   { id: 2, name: "Vue", description: "The progressive JavaScript framework" },
//   //   { id: 3, name: "Angular", description: "A TypeScript-based web application framework" },
//   // ];

//   return (
//     <div>
//       {/* {cardsData.map((card) => (
//         <Card 
//           key={card.id} 
//           name={card.name} 
//           description={card.description} 
//         />
//       ))} */}
//       {/* <UserList/> */}
//       <MyFormWithUseState/>
//       <MyFormwhithHook/>
//     </div>
//   );
// }

// export default App;


// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <Greeting/>,
//     <GreetingF/>
//   )
// }

// export default App

// import React from "react";
// import ContactFormUseState from './components/das7homework/ContactFormUseState';
// import ContactFormHookForm from './components/das7homework/ContactFormHookForm';
// import "./App.css";

// function App() {
//   return (
//     <div className="app-container">
//       <h1>React Form Management</h1>

//       <section className="form-section">
//         <ContactFormUseState />
//       </section>

//       <section className="form-section">
//         <ContactFormHookForm title='Contact Form (react-hook-form)' buttonText='Submit' btReset='Reset' />
//       </section>
//     </div>
//   );
// }

// export default App;

import React from "react";
import UserCard from './components/das8homework/ReactComponentTypeScript/UserCard';

const App: React.FC = () => {
  const handleClick=(e:React.MouseEvent<HTMLButtonElement, MouseEvent>)=>{
    console.log(e)
  }
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <UserCard name="Hakob" age={25} isOnline={true} handleClick={handleClick} />
      <UserCard name="Anna" age={22} isOnline={false} handleClick={handleClick} />
    </div>
  );
};

export default App;


