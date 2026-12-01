import React,{useState,useEffect,useRef} from 'react'
import {BsSearch} from 'react-icons/bs';
export default function HiddenSearchBarApp() {
    const [uiProps,setUiProps]=useState({
        bg:"purple",
        transition:"all .3rem",
        opacity:0,
        showSearchIcon:true,
        showSearchBar:false,
        borderBottomColor:"#fff",
    });
    let body=(document.body.style);
    let inputStyle={
        margin:"10vh 25vw",
        weight:"20vh",
        heighy:"30px",
        padding:"1rem .3rem",
        border:"none",
        outline:"none",
        background:"transparent",
        borderBottom:`10px solid {uiProps.borderBottomColor}`,
        fontSize:"1.3rem",
        color:"#eee",
        boxShadow:"0px 55px 60px -15px rgba(0,0,0,.75)",
        opacity:uiProps.opacity,
        transitions:" all .3ease"
    };
    let bsSearchStyle={
        color:"#fff",
        fontSize:50,
        position:"absolute",
        top:20,
        right:20,

    };
    const inputEl=(null);
    useEffect(()=>{
        body.background=uiProps.bg;
        body.boxShadow=uiProps.shadow;
        body.transition=uiProps.transition;
    },[uiProps.shadow]);

    const showSearch=()=>{

    
    setUiProps=({
        opacity:1,
        showSearchIcon:false,
        showSearchBar:true,
    }); 
    inputEl.current.onFocus();
};
const handleSearchFocus=()=>{
    setUiProps({
        shadow:"inset 0-6-vh 30vw 200px rgbv(0,0,0,.8)",
        borderBottomColor:"green",

    });
};
const handleSearchBlur=()=>{
    setUiProps({
        shadow:"none",
        opacity:0,
        borderBottomColor:"#fff",
        showSearchIcone:true,
    });
};


  return (
    <div className="container" style={{height:"100vh"}}>
      {uiProps.showSearchBar && (<input 
      type="text" 
      placeholder='Search...' 
      style={inputStyle}
      onFocus={handleSearchFocus}
      onBlur={handleSearchBlur}
      ref={inputEl}
      />)
      }
      {uiProps.showSearchIcon ? ( <BsSearch style={bsSearchStyle} onClick={showSearch} />): null}
    </div>
  );
}
