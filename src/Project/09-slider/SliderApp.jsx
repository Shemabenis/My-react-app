import React,{useState} from 'react';
import SloderComp from "./SloderComp";
import Title from '../components/Title';
export default function SliderApp() {
  const[slideValue,setSlideValue]=useState(0);
  const handleSliderValueChange=(e)=>{
    setSlideValue(e.target.value);
  };

  let bgColor;
  let textColor;
  if(slideValue<25){
    bgColor="red";
    textColor="brown";
  }
  if(slideValue>25 && slideValue<50){
    bgColor="blue";
    textColor="purple";
  }
  if(slideValue>50 && slideValue<75){
    bgColor="green";
    textColor="white";
  }
  if(slideValue>75){
    bgColor="orange";
    textColor="white";
  }
  if(slideValue==100){
    bgColor="red";
    //textColor="red";
  }
  return (
    <div className="container text-center ">
        
      <Title text={"Slider to grow"}/>
      <SloderComp 
         setValue={slideValue}
         handleInput={handleSliderValueChange}
         bgColor={bgColor}
         textColor={textColor}
        />
    </div>
  );
}