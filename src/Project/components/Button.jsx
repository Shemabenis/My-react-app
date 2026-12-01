import React from 'react'

export default function Button({text="Click",btnClass,icon,onClick}) {
  return (
    <div>
      <button className={`btn ${btnClass}`}onClick={onClick}>
        {icon}
        {text}
        </button>{""}
    </div>
  );
}
