import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faLinkedin, faProductHunt } from '@fortawesome/free-brands-svg-icons';
import { faGrip, faUser, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';

const Sidebar = () => {
  return (
    <div className="fixed top-0 left-0 w-52 h-full bg-gradient-to-br from-blue-500 to-purple-700 text-white pt-20 flex flex-col justify-between">
      <div>
<Link to="/dashboard" className={linkClass}><FontAwesomeIcon icon={faGrip} /> Dashboard</Link>
<Link to="/products" className={linkClass}><FontAwesomeIcon icon={faProductHunt} /> Policies</Link>
        <Link to="/profile" className={linkClass}><FontAwesomeIcon icon={faUser} /> Profile</Link>
        <Link to="/" className={linkClass}><FontAwesomeIcon icon={faRightFromBracket} /> Logout</Link>
      </div>
      <div className="flex items-center gap-4 p-5">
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
    </div>
  );
}

const linkClass = "block text-white no-underline py-3 px-5 mb-2 rounded hover:bg-white hover:text-blue-700 transition-all";

export default Sidebar;