import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      title: 'Research Director',
      company: 'TechCorp Inc.',
      image: '👩‍💼',
      rating: 5,
      text: 'DocChat AI has revolutionized how our team processes research papers. What used to take hours now takes minutes. The accuracy is incredible!'
    },
    {
      name: 'Michael Chen',
      title: 'Legal Analyst',
      company: 'LawFirm Associates',
      image: '👨‍💼',
      rating: 5,
      text: 'Processing legal documents has never been easier. DocChat AI understands complex legal terminology and provides precise answers every time.'
    },
    {
      name: 'Emily Rodriguez',
      title: 'Product Manager',
      company: 'StartupXYZ',
      image: '👩‍💻',
      rating: 5,
      text: 'Our team uses DocChat AI for analyzing user research documents. It\'s like having a brilliant assistant that never sleeps!'
    },
    {
      name: 'David Kim',
      title: 'Academic Researcher',
      company: 'University Labs',
      image: '👨‍🔬',
      rating: 5,
      text: 'The RAG technology behind DocChat AI is impressive. It maintains context perfectly and provides citations for every answer.'
    },
    {
      name: 'Lisa Wang',
      title: 'Financial Analyst',
      company: 'Investment Group',
      image: '👩‍📊',
      rating: 5,
      text: 'Analyzing financial reports is now effortless. DocChat AI extracts key insights and trends that would take our team days to find manually.'
    },
    {
      name: 'James Thompson',
      title: 'Operations Manager',
      company: 'Manufacturing Co.',
      image: '👨‍🏭',
      rating: 5,
      text: 'We use DocChat AI for processing technical manuals and documentation. It has significantly improved our operational efficiency.'
    }
  ];

  const stats = [
    { number: '50,000+', label: 'Documents Processed', icon: '📄' },
    { number: '99.9%', label: 'Accuracy Rate', icon: '🎯' },
    { number: '5,000+', label: 'Happy Users', icon: '😊' },
    { number: '24/7', label: 'AI Availability', icon: '🤖' }
  ];

  return (
    <section style={{
      padding: '100px 0',
      backgroundColor: '#0a0a0a',
      color: 'white'
    }} id="testimonials">
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem'
      }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
            background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Trusted by Professionals Worldwide
          </h2>
          <p style={{
            fontSize: '1.3rem',
            color: '#ccc',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            See how DocChat AI is transforming document workflows across industries
          </p>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          marginBottom: '5rem'
        }}>
          {stats.map((stat, index) => (
            <div key={index} style={{
              backgroundColor: '#111',
              padding: '2rem',
              borderRadius: '15px',
              textAlign: 'center',
              border: '2px solid #333',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = '#667eea';
              e.currentTarget.style.transform = 'translateY(-5px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{stat.icon}</div>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                color: '#667eea',
                marginBottom: '0.5rem'
              }}>
                {stat.number}
              </div>
              <div style={{ color: '#ccc', fontSize: '1.1rem' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem',
          marginBottom: '4rem'
        }}>
          {testimonials.map((testimonial, index) => (
            <div key={index} style={{
              backgroundColor: '#111',
              padding: '2.5rem',
              borderRadius: '20px',
              border: '2px solid #333',
              transition: 'all 0.3s ease',
              position: 'relative'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = '#667eea';
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.2)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = '#333';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              {/* Quote Icon */}
              <div style={{
                position: 'absolute',
                top: '1rem',
                right: '1.5rem',
                fontSize: '2rem',
                color: '#667eea',
                opacity: 0.3
              }}>
                "
              </div>

              {/* Stars */}
              <div style={{ marginBottom: '1.5rem' }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} style={{ color: '#ffd700', fontSize: '1.5rem' }}>★</span>
                ))}
              </div>

              {/* Testimonial Text */}
              <p style={{
                fontSize: '1.1rem',
                lineHeight: '1.7',
                color: '#e0e0e0',
                marginBottom: '2rem',
                fontStyle: 'italic'
              }}>
                "{testimonial.text}"
              </p>

              {/* User Info */}
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: '#667eea',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  marginRight: '1rem'
                }}>
                  {testimonial.image}
                </div>
                <div>
                  <div style={{
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    color: 'white',
                    marginBottom: '0.25rem'
                  }}>
                    {testimonial.name}
                  </div>
                  <div style={{ color: '#667eea', fontSize: '1rem' }}>
                    {testimonial.title}
                  </div>
                  <div style={{ color: '#999', fontSize: '0.9rem' }}>
                    {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div style={{
          textAlign: 'center',
          backgroundColor: '#111',
          padding: '4rem',
          borderRadius: '20px',
          border: '2px solid #667eea'
        }}>
          <h3 style={{
            fontSize: '2.2rem',
            marginBottom: '1.5rem',
            color: 'white'
          }}>
            Join Thousands of Satisfied Users
          </h3>
          <p style={{
            fontSize: '1.2rem',
            color: '#ccc',
            marginBottom: '2.5rem',
            maxWidth: '600px',
            margin: '0 auto 2.5rem'
          }}>
            Start your free trial today and experience the future of document analysis
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button style={{
              padding: '1rem 2.5rem',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: '25px',
              cursor: 'pointer',
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              transition: 'transform 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Start Free Trial 🚀
            </button>
            <button style={{
              padding: '1rem 2.5rem',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              border: '2px solid #667eea',
              borderRadius: '25px',
              cursor: 'pointer',
              backgroundColor: 'transparent',
              color: '#667eea',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#667eea';
              e.target.style.color = 'white';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#667eea';
            }}
            >
              Watch Demo 🎥
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
