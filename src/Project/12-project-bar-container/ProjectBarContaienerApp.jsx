import React,{useRef,useEffect,useState} from 'react'
import Title from '../components/Title'
import { ProgressBar } from '../components/ProgressBar';

export default function ProjectBarContaienerApp() {
    const[completed,setCompleted]=useState(51);
    const[status,setStatus]=useState({
        ui:55,
        ux:33,
        date:20,
    });
     const projectDate=[
        {bgColor:"#7633f9",completed:status.ui },
        {bgColor:"#28a745",completed:status.ux},
        {bgColor:"#dc3554",completed:status.date},
     ];

    const inputStyle={
          width:50,
          border:"none",
          outline:"none",
          textAlign:"center",
          borderBottom:"1px solid lightgray",
    };
    const uiInput=useRef(null); 
    useEffect(()=>{
        uiInput.current.focus();
        setInterval(()=>setCompleted(Math.floor(Math.random()*100)+1), 2000);
    }, [])
  return (   
    <div className="container container-sm mx-auto text-center">
        <Title text={"Progress Bars"}/>
        <h2>Project Status</h2>

        <ul>
            <li>
                UI Status:{" "}<input 
                type="number"
                style={inputStyle} 
                ref={uiInput}
                value={status.ui} 
                onChange={(e)=>setStatus({...status,ui:e.target.value})}
                
                />
                
            </li>
            <li>
                UX Status:{" "}<input 
                type="number"
                style={inputStyle} 
                value={status.ux} 
                onChange={(e)=>setStatus({...status,ux:e.target.value})}
                />
                </li>
            <li>
                Data Status:{" "}<input 
                type="number"
                style={inputStyle} 
                value={status.date} 
                onChange={(e)=>setStatus({...status,date:e.target.value})}
                
                />
            </li>
        </ul>
           {projectDate.map((date,idx)=>( <ProgressBar 
            key={idx}
            bgColor={date.bgColor} 
            completed={date.completed}
            />
             ))}
         <ProgressBar 
            bgColor={completed >50 ? "#7633f9": "#28a745" } 
            completed={completed}
            />
        
        
    </div> 
  )
}
