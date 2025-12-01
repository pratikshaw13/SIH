import React, { useState } from 'react'


export default function AuthForm() {
    const [islogin, setIsLogin] = useState(true);
  return (
    <div className='container'>
        <div className='form-container'>
            <div className='form-toggle'>
                <button className={islogin ? 'active': ""} onClick={()=> setIsLogin(true)}>Login</button>
                <button className={!islogin ? 'active' : ""} onClick={()=> setIsLogin(false)}>Register</button>
            </div>
            {islogin ? <>
                <div className='form'>
                    {/* <h2>Login Form</h2> */}
                    <input type = 'text' placeholder='Substation ID'required/>
                    <input type = 'text' placeholder='User ID'required/>
                    <input type='password' placeholder='Password'required/>
                    <a href='#'>Forgot Password?</a>
                    <button>Login</button> 
                </div>
            </> : <>
            <div className='form'>
            {/* <h2>Register Form</h2> */}
                    <input type = 'text' placeholder='Name'required/>
                    <input type = 'text' placeholder='User ID'required/>
                    <input type='password' placeholder='Password'required/>
                    <input type='tel' placeholder='Phone'required/>
                    <input type='email' placeholder='E-Mail'required/>
                    <input type='text' placeholder='Address'required/>
                    <button>Register</button>
                </div>
            </>}
        </div>
    </div>
  );
};