import React from 'react'
import Title from '../components/Title'

export default function RandomizeColor() {
    function handleClick(e){
        console.log(e.target);
    }
    const handleSeClick=(e)=>{
        console.log(e.target);
    };
    const handlepriClick=(e)=>{
        /* console.log(e.target); */
        console.log(getRandomColor());
        let body=document.querySelector("body");
        body.style.background=getRandomColor();
        e.target.style.background=getRandomColor();
    };
    function getRandomColor(){
        let letter="0123456789ABCDEF";
        let color="#";
        for (let i=0;i<6;i++){
            color+=letter[Math.floor(Math.random()*16)];
    }
    return color;
}
function handlecalculations(e){
    let x=90;
    let y=10;
    let z=x*y;
    console.log(x+"*"+y+"="+z); 
    for(let i=2;i<20;i++){
        let count=0;
        for(let j=1;j<i+1;j++){
            if(i%j==0){
                count++;
            }
            
    }
    if(count==2){
                console.log(i);
            }
}}
  return(
    <div className="container m-auto text-center">
      <Title text="Randomize colors" classes={"mb-4"}/>
      <button className="btn btn-danger" onClick={(e)=>handleClick(e)}>Click me</button>
      <button className="btn btn-success" onClick={handleSeClick}>Click me</button>
        <button className="btn btn-primary" onClick={handlepriClick}>Click me</button>
      <button className="btn btn-warning" onClick={handlepriClick}>Click me</button>
      <button className="btn btn-info" onClick={(e)=>handlecalculations(e)}>Calculate</button>
    </div>
  );
}
