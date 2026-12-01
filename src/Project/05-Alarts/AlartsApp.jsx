import React from 'react'
//import Title from "../components/Alert";
import Alert from '../components/Alert';
export default function AlartsApp() {
  return (
    <div className="Container m-auto">
     <Alert type={"success"}message={"Successful Login"} />
     <Alert type={"info"}message={"Time triggered"} delay={true} />
    </div>
  )
}