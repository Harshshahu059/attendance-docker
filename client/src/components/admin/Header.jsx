import React from 'react'
import './style/header.css'
import { LuUserRoundPlus } from "react-icons/lu";
import { FaPlus } from "react-icons/fa6";
function Header({text1,text2,btnText,btnOnlick,btn=true,isDisabled=false}) {
    return (
        <div className="page-header">
            <div className="page-header-left">
                <h1>{text1}</h1>
                <p>{text2}</p>
            </div>

           {btn&&<div className="page-header-right">
                <button 
                    className="primary-header-btn" 
                    onClick={()=>btnOnlick((prev)=>!prev)} 
                    disabled={isDisabled}
                    >
                    <FaPlus size={18} />
                    <span>{btnText}</span>
                </button>
            </div>}
        </div>


    )
}

export default Header