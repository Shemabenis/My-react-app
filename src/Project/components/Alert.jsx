import React,{useState, useEffect} from 'react'
import Button from "./Button";
export default function Alert({type,message,delay=false,delayTime=400}) {
    const [showAlert, setShowAlert]=useState(true);
    const closeAlert=(e)=>{
         e.target.parentElement.parentElement.classList.add("fadeAlert");
         setTimeout(()=>{
          setShowAlert(false);
         },400);
    };
    useEffect(()=>{
      delay && setShowAlert(false);
    },delayTime);
  return (showAlert && 
    <div className={`alert alert-${type}`}>
    
    <div className="aler-close">
      <span className="mr-1">{message}</span>
      <Button btnClass={"btn-close"} text={""} onClick={closeAlert}/>
    </div>
    </div>
  )
}
