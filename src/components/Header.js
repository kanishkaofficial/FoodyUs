import { useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { useState, useEffect } from "react";
//HEADER
const Header = () =>{
    const [btnNameReact, setBtnReact] = useState("Login");
    
    useEffect(() =>{
        console.log("useEffect called")
    }, []);
    return (
        <div className="header">
          <div className="logo_container">
            <img className="logo" src={LOGO_URL} />
            </div>  
            <div className="nav_items">
            <ul>
                <li>Home</li>   
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Cart</li>
                <button className="login" onClick={()=>{
                    btnNameReact==="Login" ? 
                    setBtnReact("Logout"): setBtnReact("Login");
                }}>
                {btnNameReact}    
                </button>
            </ul>
            </div>
        </div>
    );
};

export default Header;