import React from 'react'
import Lottie from "lottie-react";
import animationData from "../assets/animation/pageNotFound.json";
import './PageNotFound.css'
import { useNavigate } from 'react-router-dom';

function PageNotFound() {

  const navigate=useNavigate()

  return (
    <div className='pageNotFound'>
      <Lottie animationData={animationData} className='lottie'/>
      
        <button onClick={() => navigate('/')}>
          Back to Home
        </button>
    </div>
  );
}

export default PageNotFound