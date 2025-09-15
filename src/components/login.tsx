import React from 'react';

const Login = () => {
  const handleLogin = () => {
    window.location.href = '/dashboard';
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f0f2f5'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 0 10px rgba(5, 8, 185, 0.2)',
        width: '300px',
        textAlign: 'center'
      }}>
        {/* Logo centered */}
        <div style={{ marginBottom: '20px' }}>
          <img src="/logo.png" alt="logo" style={{ display: 'block', margin: '0 auto', width: '100px', height: '100px' }} />
        </div>

        <h2 style={{ marginBottom: '30px' }} className='text-3xl font-bold'>Login</h2>
        <form style={{ textAlign: 'left' }}>
          <label htmlFor="username" style={{ display: 'block', marginBottom: '5px' }}>Username</label>
          <input
            type="text"
            id="username"
            placeholder="Enter username"
            style={{ width: '100%', padding: '10px', marginBottom: '20px', borderRadius: '5px', border: '1px solid #ccc' }}
          />

          <label htmlFor="password" style={{ display: 'block', marginBottom: '5px' }}>Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter password"
            style={{ width: '100%', padding: '10px', marginBottom: '20px', borderRadius: '5px', border: '1px solid #ccc' }}
          />

          <button
            type="button"
            onClick={handleLogin}
            style={{ width: '100%', padding: '10px', backgroundColor: 'rgb(121, 163, 6)', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
          >
            Login
          </button>
        </form>

        <p style={{ marginTop: '20px', textAlign: 'center' }}>
          <a href="#" style={{ textDecoration: 'none', color: 'rgb(121, 163, 6)' }}>Forgot password?</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
