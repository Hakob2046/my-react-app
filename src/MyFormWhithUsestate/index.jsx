import React, { useState } from 'react';

function MyFormWithUseState() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  const handleFirstNameChange = (e) => {
    setFirstName(e.target.value);
  };

  const handleLastNameChange = (e) => {
    setLastName(e.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ firstName, lastName, email });
    // Այստեղ կատարվում է ֆորմայի ներկայացման տրամաբանությունը
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Անուն:
        <input type="text" value={firstName} onChange={handleFirstNameChange} />
      </label>
      <label>
        Ազգանուն:
        <input type="text" value={lastName} onChange={handleLastNameChange} />
      </label>
      <label>
        Էլ. փոստ:
        <input type="email" value={email} onChange={handleEmailChange} />
      </label>
      <button type="submit">Ներկայացնել</button>
    </form>
  );
}

export default MyFormWithUseState;