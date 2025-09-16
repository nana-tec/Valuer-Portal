import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import {  faLocationDot, faUser,faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import 'flag-icons/css/flag-icons.min.css';

const Navbar = () => {
  return (
    <div className="bg-gradient-to-br from-blue-500 to-purple-700 text-white p-6 fixed w-full top-0 z-50 flex justify-between items-center">
      <div className="flex items-left gap-6">
        <div><FontAwesomeIcon icon={faEnvelope} />Email: valuer@example.com</div>
 <div>
  <span className="fi fi-ke" style={{marginRight: '1px'}}></span>
  +254 700 000 000
</div> </div>
      <div className="flex items-center gap-6">
        <div><FontAwesomeIcon icon={faLocationDot} />Location: Nairobi, Kenya</div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex gap-3">
          <a href='https://facebook.com' target='_blank' rel='noopener noreferrer' className='text-white hover:text-gray-300'>
            <FontAwesomeIcon icon={faFacebook} />
          </a>
          <a href='https://twitter.com' target='_blank' rel='noopener noreferrer' className='text-white hover:text-gray-300'>
            <FontAwesomeIcon icon={faTwitter} />
          </a>
          <a href='https://linkedin.com' target='_blank' rel='noopener noreferrer' className='text-white hover:text-gray-300'>
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
        </div>
        <Link to="/profile" className="ml-6 text-white hover:text-gray-300 font-semibold">
          <FontAwesomeIcon icon={faUser} /> Me
        </Link>
      </div>
    </div>
  );
};

export default Navbar;