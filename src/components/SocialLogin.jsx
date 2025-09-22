import React from 'react'
import googleLogo from '../assets/google.svg'
const SocialLogin = () => {
  return (
     <div className='social-login'>
        <button className='social-button'>
          
        <img src={googleLogo} alt="Google" className="social-icon" />
        
        Google

        </button>
      </div>
  )
}

export default SocialLogin