import React from 'react'

const InputField = ({type,placeholder,icon}) => {
  return (
    <div className='input-wrapper'>
          <input type={type} placeholder={placeholder} className='input-field' required/>
          {/* <img src={mailLogo} alt="Email"  /> */}
          <i className="material-icons">{icon}</i>
          {type === 'password' && (
            <i className="material-icons eye-icon">
                visibility_off
            </i>
          )}
           

        </div>
  )
}

export default InputField