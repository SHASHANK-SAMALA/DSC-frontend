// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // For making HTTP requests more easily

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  // State to hold the logged-in user's data (id, name, etc.)
  const [user, setUser] = useState(null); 
  const navigate = useNavigate();

  // On component mount, check if user data is already in local storage
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Failed to parse user data from localStorage:", error);
        localStorage.removeItem('currentUser'); // Clear corrupt data
      }
    }
  }, []);

  const handleScrollTo = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    const email = e.target.elements.email.value;
    const password = e.target.elements.password.value;

    try {
      // Make a POST request to your Flask backend login endpoint
      const response = await axios.post('http://127.0.0.1:5000/api/login', { // *** IMPORTANT: Match your Flask URL ***
        email,
        password
      });

      const { user_id, user_name } = response.data; // Get user_id and user_name from Flask response

      // Store user data in state and local storage
      setUser({ id: user_id, name: user_name });
      localStorage.setItem('currentUser', JSON.stringify({ id: user_id, name: user_name }));

      setShowSignIn(false); // Close the sign-in modal
      navigate('/chat'); // Redirect to the chat page
    } catch (error) {
      console.error('Sign In Error:', error.response ? error.response.data : error.message);
      alert('Sign In Failed: ' + (error.response?.data?.message || 'Invalid credentials or server error.'));
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    const fullName = e.target.elements.fullName.value;
    const email = e.target.elements.email.value;
    const password = e.target.elements.password.value;

    try {
      // Make a POST request to your Flask backend register endpoint
      const response = await axios.post('http://127.0.0.1:5000/api/register', { // *** IMPORTANT: Match your Flask URL ***
        fullName,
        email,
        password
      });

      const { user_id, user_name } = response.data; // Get new user_id and user_name from Flask response

      // Store user data in state and local storage
      setUser({ id: user_id, name: user_name });
      localStorage.setItem('currentUser', JSON.stringify({ id: user_id, name: user_name }));

      setShowSignUp(false); // Close the sign-up modal
      navigate('/chat'); // Redirect to the chat page
    } catch (error) {
      console.error('Sign Up Error:', error.response ? error.response.data : error.message);
      alert('Sign Up Failed: ' + (error.response?.data?.message || 'Registration failed. Email might already be in use.'));
    }
  };

  const handleSignOut = () => {
    setUser(null); // Clear user state
    localStorage.removeItem('currentUser'); // Clear local storage
    navigate('/'); // Redirect to home page
  };

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        backgroundColor: '#000000',
        borderBottom: '2px solid #667eea',
        boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
        color: 'white',
        padding: '1rem 0',
        zIndex: 1000,
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 20px rgba(102, 126, 234, 0.5)',
            cursor: 'pointer'
          }} onClick={() => navigate('/')}>
            🤖 DocChat AI
          </div>
          
          <ul style={{
            display: 'flex',
            listStyle: 'none',
            margin: 0,
            padding: 0,
            gap: '2.5rem'
          }}>
            <li style={{
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: '1.1rem',
              fontWeight: '600',
              padding: '0.5rem 0',
              position: 'relative'
            }}
            onMouseOver={(e) => {
              e.target.style.color = '#667eea';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.target.style.color = 'white';
              e.target.style.transform = 'translateY(0)';
            }}
            onClick={() => navigate('/')}>
              Home
            </li>
            <li style={{
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: '1.1rem',
              fontWeight: '600',
              padding: '0.5rem 0'
            }}
            onMouseOver={(e) => {
              e.target.style.color = '#667eea';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.target.style.color = 'white';
              e.target.style.transform = 'translateY(0)';
            }}
            onClick={() => handleScrollTo('features')}>
              Features
            </li>
            <li style={{
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: '1.1rem',
              fontWeight: '600',
              padding: '0.5rem 0'
            }}
            onMouseOver={(e) => {
              e.target.style.color = '#667eea';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.target.style.color = 'white';
              e.target.style.transform = 'translateY(0)';
            }}
            onClick={() => handleScrollTo('how-it-works')}>
              How It Works
            </li>
            <li style={{
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: '1.1rem',
              fontWeight: '600',
              padding: '0.5rem 0'
            }}
            onMouseOver={(e) => {
              e.target.style.color = '#667eea';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.target.style.color = 'white';
              e.target.style.transform = 'translateY(0)';
            }}
            onClick={() => handleScrollTo('pricing')}>
              Pricing
            </li>
            <li style={{
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: '1.1rem',
              fontWeight: '600',
              padding: '0.5rem 0'
            }}
            onMouseOver={(e) => {
              e.target.style.color = '#667eea';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.target.style.color = 'white';
              e.target.style.transform = 'translateY(0)';
            }}
            onClick={() => navigate('/about')}>
              About
            </li>
            <li style={{
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: '1.1rem',
              fontWeight: '600',
              padding: '0.5rem 0'
            }}
            onMouseOver={(e) => {
              e.target.style.color = '#667eea';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.target.style.color = 'white';
              e.target.style.transform = 'translateY(0)';
            }}
            onClick={() => navigate('/contact')}>
              Contact
            </li>
          </ul>

          <div>
            {user ? (
              // If user is logged in, show "Welcome" and "Sign Out"
              <span style={{ marginRight: '1rem', fontSize: '1.1rem', fontWeight: '600' }}>
                Welcome, {user.name}!
              </span>
            ) : null}

            {user ? (
              <button
                style={{
                  padding: '0.75rem 1.5rem',
                  margin: '0 0.5rem',
                  border: '2px solid #667eea',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: '600',
                  backgroundColor: 'transparent',
                  color: '#667eea',
                  transition: 'all 0.3s ease'
                }}
                onClick={handleSignOut}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = '#667eea';
                  e.target.style.color = 'white';
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#667eea';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Sign Out
              </button>
            ) : (
              // If user is not logged in, show "Sign In" and "Get Started"
              <>
                <button
                  style={{
                    padding: '0.75rem 1.5rem',
                    margin: '0 0.5rem',
                    border: '2px solid #667eea',
                    borderRadius: '25px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: '600',
                    backgroundColor: 'transparent',
                    color: '#667eea',
                    transition: 'all 0.3s ease'
                  }}
                  onClick={() => setShowSignIn(true)}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = '#667eea';
                    e.target.style.color = 'white';
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = '#667eea';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Sign In
                </button>
                <button
                  style={{
                    padding: '0.75rem 1.5rem',
                    margin: '0 0.5rem',
                    border: 'none',
                    borderRadius: '25px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: '600',
                    background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
                  }}
                  onClick={() => setShowSignUp(true)}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.5)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
                  }}
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Sign In Modal */}
      {showSignIn && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 2000,
          backdropFilter: 'blur(10px)'
        }} onClick={() => setShowSignIn(false)}>
          <div style={{
            position: 'relative',
            backgroundColor: '#111',
            padding: '3rem',
            borderRadius: '20px',
            width: '450px',
            maxWidth: '90%',
            color: 'white',
            border: '2px solid #667eea',
            boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)'
          }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', color: '#667eea' }}>
              Welcome Back! 🚀
            </h2>
            <form onSubmit={handleSignIn}>
              <input
                type="email"
                placeholder="Email Address"
                name="email" // Added name attribute for easier access in handler
                required
                style={{
                  width: '100%',
                  padding: '1rem',
                  margin: '0.75rem 0',
                  border: '2px solid #333',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  backgroundColor: '#000',
                  color: 'white',
                  boxSizing: 'border-box'
                }}
              />
              <input
                type="password"
                placeholder="Password"
                name="password" // Added name attribute
                required
                style={{
                  width: '100%',
                  padding: '1rem',
                  margin: '0.75rem 0',
                  border: '2px solid #333',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  backgroundColor: '#000',
                  color: 'white',
                  boxSizing: 'border-box'
                }}
              />
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '1rem',
                  margin: '1.5rem 0',
                  background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease'
                }}
              >
                Sign In & Start Chatting
              </button>
            </form>
            <p style={{ textAlign: 'center', color: '#ccc' }}>
              Don't have an account?
              <span
                style={{ color: '#667eea', cursor: 'pointer', marginLeft: '5px', fontWeight: 'bold' }}
                onClick={() => { setShowSignIn(false); setShowSignUp(true); }}
              >
                Create Account
              </span>
            </p>
            <button
              style={{
                position: 'absolute',
                top: '15px',
                right: '20px',
                background: 'none',
                border: 'none',
                fontSize: '2rem',
                cursor: 'pointer',
                color: '#667eea'
              }}
              onClick={() => setShowSignIn(false)}
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Sign Up Modal */}
      {showSignUp && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 2000,
          backdropFilter: 'blur(10px)'
        }} onClick={() => setShowSignUp(false)}>
          <div style={{
            position: 'relative',
            backgroundColor: '#111',
            padding: '3rem',
            borderRadius: '20px',
            width: '450px',
            maxWidth: '90%',
            color: 'white',
            border: '2px solid #667eea',
            boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)'
          }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', color: '#667eea' }}>
              Join DocChat AI! 🎉
            </h2>
            <form onSubmit={handleSignUp}>
              <input
                type="text"
                placeholder="Full Name"
                name="fullName" // Added name attribute
                required
                style={{
                  width: '100%',
                  padding: '1rem',
                  margin: '0.75rem 0',
                  border: '2px solid #333',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  backgroundColor: '#000',
                  color: 'white',
                  boxSizing: 'border-box'
                }}
              />
              <input
                type="email"
                placeholder="Email Address"
                name="email" // Added name attribute
                required
                style={{
                  width: '100%',
                  padding: '1rem',
                  margin: '0.75rem 0',
                  border: '2px solid #333',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  backgroundColor: '#000',
                  color: 'white',
                  boxSizing: 'border-box'
                }}
              />
              <input
                type="password"
                placeholder="Password"
                name="password" // Added name attribute
                required
                style={{
                  width: '100%',
                  padding: '1rem',
                  margin: '0.75rem 0',
                  border: '2px solid #333',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  backgroundColor: '#000',
                  color: 'white',
                  boxSizing: 'border-box'
                }}
              />
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '1rem',
                  margin: '1.5rem 0',
                  background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Create Account & Start Free
              </button>
            </form>
            <p style={{ textAlign: 'center', color: '#ccc' }}>
              Already have an account?
              <span
                style={{ color: '#667eea', cursor: 'pointer', marginLeft: '5px', fontWeight: 'bold' }}
                onClick={() => { setShowSignUp(false); setShowSignIn(true); }}
              >
                Sign In
              </span>
            </p>
            <button
              style={{
                position: 'absolute',
                top: '15px',
                right: '20px',
                background: 'none',
                border: 'none',
                fontSize: '2rem',
                cursor: 'pointer',
                color: '#667eea'
              }}
              onClick={() => setShowSignUp(false)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;