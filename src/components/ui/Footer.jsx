import React from 'react';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer style={{
      backgroundColor: '#000',
      color: 'white',
      padding: '5rem 0 3rem',
      borderTop: '2px solid #333'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem'
      }}>
        
        {/* Newsletter Signup */}
        <div style={{
          backgroundColor: '#111',
          padding: '3rem',
          borderRadius: '20px',
          marginBottom: '4rem',
          textAlign: 'center',
          border: '2px solid #333'
        }}>
          <h3 style={{
            fontSize: '2.2rem',
            marginBottom: '1rem',
            color: 'white'
          }}>
            Stay Updated with DocChat AI
          </h3>
          <p style={{
            fontSize: '1.2rem',
            color: '#ccc',
            marginBottom: '2rem'
          }}>
            Get the latest updates, tips, and insights delivered to your inbox
          </p>
          <div style={{
            display: 'flex',
            maxWidth: '500px',
            margin: '0 auto',
            gap: '0.5rem'
          }}>
            <input
              type="email"
              placeholder="Enter your email address"
              style={{
                flex: 1,
                padding: '1rem 1.5rem',
                borderRadius: '30px',
                border: '2px solid #333',
                backgroundColor: '#000',
                color: 'white',
                fontSize: '1rem'
              }}
            />
            <button style={{
              padding: '1rem 2rem',
              backgroundColor: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '30px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#5a6fd8'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#667eea'}
            >
              Subscribe
            </button>
          </div>
        </div>

        {/* Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem'
        }}>
          
          {/* Company Info */}
          <div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              DocChat AI
            </h3>
            <p style={{
              color: '#ccc',
              marginBottom: '1.5rem',
              lineHeight: '1.7'
            }}>
              Transform your documents into intelligent conversations. Experience the future of document analysis with our advanced RAG technology.
            </p>
            <div style={{
              display: 'flex',
              gap: '1rem'
            }}>
              <a href="#" style={{
                fontSize: '1.5rem',
                color: '#667eea',
                transition: 'color 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.color = '#5a6fd8'}
              onMouseOut={(e) => e.target.style.color = '#667eea'}
              >
                📘
              </a>
              <a href="#" style={{
                fontSize: '1.5rem',
                color: '#667eea',
                transition: 'color 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.color = '#5a6fd8'}
              onMouseOut={(e) => e.target.style.color = '#667eea'}
              >
                🐦
              </a>
              <a href="#" style={{
                fontSize: '1.5rem',
                color: '#667eea',
                transition: 'color 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.color = '#5a6fd8'}
              onMouseOut={(e) => e.target.style.color = '#667eea'}
              >
                💼
              </a>
              <a href="#" style={{
                fontSize: '1.5rem',
                color: '#667eea',
                transition: 'color 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.color = '#5a6fd8'}
              onMouseOut={(e) => e.target.style.color = '#667eea'}
              >
                📧
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Product
            </h3>
            <a href="#features" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Features
            </a>
            <a href="#pricing" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Pricing
            </a>
            <a href="#" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Enterprise
            </a>
            <a href="#" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              API Documentation
            </a>
            <a href="#" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Integration Guide
            </a>
          </div>

          {/* Resources */}
          <div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Resources
            </h3>
            <a href="#" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Help Center
            </a>
            <a href="#" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Tutorials
            </a>
            <a href="#" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Blog
            </a>
            <a href="#" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Case Studies
            </a>
            <a href="#" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Webinars
            </a>
          </div>

          {/* Company */}
          <div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Company
            </h3>
            <a 
              onClick={() => navigate('/about')}
              style={{
                display: 'block',
                color: '#ccc',
                marginBottom: '0.75rem',
                transition: 'color 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => e.target.style.color = '#667eea'}
              onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              About Us
            </a>
            <a href="#" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Careers
            </a>
            <a href="#" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Press Kit
            </a>
            <a 
              onClick={() => navigate('/contact')}
              style={{
                display: 'block',
                color: '#ccc',
                marginBottom: '0.75rem',
                transition: 'color 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => e.target.style.color = '#667eea'}
              onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Contact
            </a>
            <a href="#" style={{
              display: 'block',
              color: '#ccc',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Partners
            </a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div style={{
          borderTop: '1px solid #333',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            DocChat AI
          </div>
          
          <div style={{
            display: 'flex',
            gap: '2rem',
            flexWrap: 'wrap'
          }}>
            <a href="#" style={{
              color: '#ccc',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Privacy Policy
            </a>
            <a href="#" style={{
              color: '#ccc',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Terms of Service
            </a>
            <a href="#" style={{
              color: '#ccc',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              Cookie Policy
            </a>
            <a href="#" style={{
              color: '#ccc',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = '#ccc'}
            >
              GDPR Compliance
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div style={{
          textAlign: 'center',
          marginTop: '3rem',
          paddingTop: '2rem',
          borderTop: '1px solid #333',
          color: '#999',
          fontSize: '0.9rem'
        }}>
          © {new Date().getFullYear()} DocChat AI Technologies, Inc. All rights reserved. | Powered by Advanced RAG Technology | SOC 2 Type II Compliant | Enterprise-Grade Security
          <p style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
            Patents Pending • Made with ❤️ in Silicon Valley • Trusted by Fortune 500 Companies Worldwide
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
