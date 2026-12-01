import React,{useState} from 'react';
import LockSlider from'./LockSlider';
import {AiFillUnlock} from 'react-icons/ai';
import LockscreenImg from '../08-slide-to-unlock/images.jpg';
//import HomescreenImg from './public/home.jpg';
export default function SlideToUnlockApp() {
    const[uiProps,setUiProps]=useState({
        uiText:"Unlock screen",
        uiColor:"#eee",
        uiBg:`url(${LockscreenImg}) no-repeat center center/cover`,

    });
    const [showLockSlider,setShowLockSlider] = useState(true);
  const [lockSliderValue,setLockSliderValue] = useState(0);

  const handleLockSliderInput=(e)=>{
    setLockSliderValue(e.target.value);
    //console.log(e.target.value);
    setShowLockSlider(false);
  };


  return (
    <div className="container text-center d-flex flex-column border-20 shadow-md"
    style={{
        height:"70vh",
        marginTop:"15vh",
        width:340,
        border:"4px solid #000",
        background:uiProps.uiBg,
    }}>
        <h1 className="title" style={{color: uiProps.uiColor}} >{uiProps.uiText}</h1>
        {showLockSlider ? (<LockSlider width={"250px"} handleInput={handleLockSliderInput} value={lockSliderValue}/>):
        (<AiFillUnlock className="unlockIcon"/>)
        }
       
    </div>
  );
}
