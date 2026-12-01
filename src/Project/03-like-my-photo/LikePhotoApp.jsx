import React,{useState} from 'react'
import Title from '../components/Title'
import { FaSmileBeam} from "react-icons/fa";
import { AiFillHeart,AiOutlineHeart,AiOutlineComment } from "react-icons/ai";
/* import fuck from "./././public/images(1).jpg" */
export default function LikePhotoApp() {
  /* let like=false; */
  const[like,setLike]=useState(false);
  const[count,setCount]=useState(0);
  const tuggleLike=()=>{
    if(!like){
      setLike(true);
      setCount(count+1);
    }
    else{
      setLike(false);
      setCount(count-1);
    }
  }
  return (
    <div className="container text-center">
        <Title text={"Like a Photo App"} />
        <Title className="subtitle" text={`Likes ${count}`} />
        <div className="card card-dark m-auto"shadow-sm style={{width:300, cursor:"pointer" }}onDoubleClick={tuggleLike}>
        <div className="card-haeder fs-xl">
            <FaSmileBeam className="me-2rem"/>

            <small>DoggyDog</small>
              </div>
              <img src="../../../renamed.jpg" alt="img" style={{height:"fit-content",background:"white"}} ></img>
              <div className="card-footer fx-xl d-flex" style={{justifyContent: "space-between"}}>
                <AiOutlineComment/>
                {like? <AiFillHeart className="text-danger"onClick={tuggleLike}/>:<AiOutlineHeart onClick={tuggleLike}/>}
              </div>
              {/* <FaOutlineComment/> */}
        </div>
    </div>
  )
}

