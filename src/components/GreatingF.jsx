import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';


const GreetingF = (props) => {
  const [message, setMessage] = useState('Hello');
  const ages = [15,23,44,56,78];
  const handelClick = () => setMessage('newmessage')
  
  
  

  return (
    <div>
      <h2>{message}, {props.name}!</h2>
      <button onClick={handelClick}>Enter</button>
      {ages.map((age) => (
  <li key={uuidv4()}>{age}</li>
))}
      <p>This is a functional component.</p>
    </div>
  );
};

export default GreetingF;
