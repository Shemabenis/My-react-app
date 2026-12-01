import React, {useState} from 'react'
import Title from '../components/Title'

export default function EsignatureApp() {
  const [name,setName]=useState("Name");
  const handleNameChange=(e)=>{
    /* console.log(e.target.value); */
    setName(e.target.value);
  };
  const [date,setDate]=useState("Date");
   const handleDateChange=(e)=>{
    /* console.log(e.target.value); */
    setDate(e.target.value);
  }
  const inputStyle = {
    border: "none",
    borderBottom: "2px dotted black",
    outline: "none",
    padding: ".35rem 0",
  };
  document.body.style.background= "#eee";
  return (
    <div className="container text-center">
      <Title classes={"title"} text={name}/>
      <Title classes={"main-title mb-4"} text={date}/> 
      <p>This is a simple e-signature app.</p>
      <footer className="d-flex" style={{ justifyContent:"space-around", position: "relative", top: "40vh"}}>
         <input type="date" value={date} style={inputStyle} onChange={handleDateChange}></input>
         <input type="text" value={name} style={inputStyle} onChange={handleNameChange}></input>
      </footer>
     </div>
  );

}
