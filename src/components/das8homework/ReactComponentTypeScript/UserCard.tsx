import React from "react";
import { UserCardProps } from "./types";
import './UserCard.css'

const UserCard: React.FC<UserCardProps> = ({ name, age, isOnline, handleClick }) => {
  return (
    <div
      className='user-card-vraper'
    >
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Status: {isOnline ? " Online" : "Offline"}</p>
      <button onClick={(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => handleClick(e)}>Submit</button>
    </div>
  );
};

export default UserCard;
