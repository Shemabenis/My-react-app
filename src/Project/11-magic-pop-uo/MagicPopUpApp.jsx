import React,{useState,useEffect} from 'react'
import Popupcomponent from '../components/Popupcomponent';
import Button from '../components/Button';
import Title from '../components/Title';

export default function MagicPopUpApp() {
  const [trigger,setTrigger]=useState(false);
  const [timeTrigger, setTimeTrigger] = useState(false);
  const [timeTriggerWarning, setTimeTriggerWarning] = useState(false);
  const triggerPopup=()=>{
    console.log("triggerPopup");
    setTrigger(true);
  };
   useEffect(() => {
    const timer = setTimeout(() => {
      setTimeTrigger(true);
    }, 8000);
    setTimeout(()=>{
      setTimeTriggerWarning(true);
    }, 5000);
  
  }, []);
  return (
    <div className="text-center">
      <Title text={"Click for pop up, or wait 3 seconds."}/>
      <Button btnClass={"btn-primary"} onClick={triggerPopup}/>
      
        <Popupcomponent 
        type={"alert-info"} 
        title={"Trigger Popup"} 
        text={"This popup was triggered by a button "}
        handleClose={setTrigger}
        trigger={trigger}
        /> 
        <Popupcomponent 
        type={"alert-danger"} 
        title={"Time trigger Popup"} 
        text={"This popup was triggered by a delay "}
        handleClose={setTimeTrigger}
        trigger={timeTrigger}
        /> 

        <Popupcomponent 
        type={"alert-warning"} 
        title={"Time trigger Popup"} 
        text={"This popup was triggered by a delay "}
        handleClose={setTimeTriggerWarning}
        trigger={timeTriggerWarning}
        /> 
        
    </div>
  );
}
