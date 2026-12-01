import React, {useContext} from 'react';
import Title from '../components/Title';
import Button from '../components/Button';
import {ThemeContext,themes} from './context/Theme_Context';

export default function Blog() {
    const {theme,changeTheme} = useContext(ThemeContext);
    return (
        <div className="container p-1">
            <Title text={`My Blog with ${theme} Theme`}/>
            <span style={{position:"absolute",top:10,right:10}}>
                <Button text={theme==="dark"?"light":"dark"}
                 btnClass={`${theme==="dark"&& "btn-light"} btn-sm` }
                 onClick={changeTheme}
                 />
            </span>
            <p>
                Depending on your device, you can quickly type the degree sign using these shortcuts:
            </p>
        </div>
    )
}