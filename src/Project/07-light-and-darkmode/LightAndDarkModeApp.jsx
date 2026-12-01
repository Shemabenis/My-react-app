import React,{useState,useEffect} from 'react';
import Blog from '../07-light-and-darkmode/Blog';
import {ThemeContext,themes} from './context/Theme_Context';
//import { FaThemeco } from 'react-icons/fa6';
//import { LiaThemeco } from 'react-icons/lia';
export default function LightAndDarkModeApp() {
 const [theme, setTheme] = useState(themes.light);
    function changeTheme(){
    //console.log(theme);
    setTheme(theme===themes.dark? themes.light:themes.dark);
  } 
  useEffect(()=>{
      let docBody= document.body;
      switch(theme){
        case themes.light:
          docBody.classList.remove("bg-dark");
          docBody.classList.remove("text-light");
          docBody.classList.add("bg-light");
          docBody.classList.add("text-dark");
          break;
        case themes.dark:
          docBody.classList.remove("bg-light");
          docBody.classList.remove("text-dark");
          docBody.classList.add("bg-dark");
          docBody.classList.add("text-light");
          break;
      }
  },[theme]);
  return (
    <ThemeContext.Provider value={{theme, changeTheme}}>
      <Blog theme={theme}/>
    </ThemeContext.Provider>

  )
}

    