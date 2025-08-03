import React from 'react';
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";


const About = () => {
  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: 'white' }}>
      <Navbar />
      
      <div style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          
          {/* Hero Section */}
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h1 style={{
              fontSize: '3.5rem',
              fontWeight: 'bold',
              marginBottom: '2rem',
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              About DocChat AI
            </h1>
            <p style={{
              fontSize: '1.3rem',
              color: '#ccc',
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: '1.6'
            }}>
              We're revolutionizing how people interact with documents through cutting-edge AI technology, 
              making information more accessible and actionable than ever before.
            </p>
          </div>

          {/* Mission Section */}
          <div style={{
            backgroundColor: '#111',
            padding: '4rem',
            borderRadius: '20px',
            marginBottom: '4rem',
            border: '2px solid #333'
          }}>
            <h2 style={{
              fontSize: '2.5rem',
              marginBottom: '2rem',
              color: '#667eea',
              textAlign: 'center'
            }}>
              Our Mission
            </h2>
            <p style={{
              fontSize: '1.2rem',
              lineHeight: '1.8',
              color: '#e0e0e0',
              textAlign: 'center',
              maxWidth: '900px',
              margin: '0 auto'
            }}>
              At DocChat AI, we believe that every document contains valuable insights waiting to be discovered. 
              Our mission is to break down the barriers between humans and information by creating intelligent, 
              conversational interfaces that make document analysis as natural as talking to a knowledgeable colleague.
            </p>
          </div>

          {/* Team Section */}
          <div style={{ marginBottom: '4rem' }}>
            <h2 style={{
              fontSize: '2.5rem',
              marginBottom: '3rem',
              color: 'white',
              textAlign: 'center'
            }}>
              Our Team
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem'
            }}>
              {[
                {
                  name: 'Dr. Sarah Chen',
                  role: 'CEO & Co-Founder',
                  bio: 'Former AI researcher at Google, PhD in Computer Science from Stanford. Passionate about making AI accessible to everyone.',
                  image: '👩‍💼'
                },
                {
                  name: 'Marcus Rodriguez',
                  role: 'CTO & Co-Founder',
                  bio: 'Ex-Microsoft engineer with 15+ years in machine learning and natural language processing. Expert in RAG technology.',
                  image: '👨‍💻'
                },
                {
                  name: 'Dr. Emily Watson',
                  role: 'Head of AI Research',
                  bio: 'Former research scientist at OpenAI. Specializes in language models and document understanding systems.',
                  image: '👩‍🔬'
                },
                {
                  name: 'David Kim',
                  role: 'Head of Product',
                  bio: 'Product leader with experience at Notion and Figma. Focused on creating intuitive user experiences.',
                  image: '👨‍🎨'
                }
              ].map((member, index) => (
                <div key={index} style={{
                  backgroundColor: '#111',
                  padding: '2rem',
                  borderRadius: '15px',
                  textAlign: 'center',
                  border: '2px solid #333',
                  transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{member.image}</div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#667eea' }}>
                    {member.name}
                  </h3>
                  <p style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#999' }}>
                    {member.role}
                  </p>
                  <p style={{ color: '#ccc', lineHeight: '1.6' }}>
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Values Section */}
          <div style={{
            backgroundColor: '#0a0a0a',
            padding: '4rem',
            borderRadius: '20px',
            marginBottom: '4rem'
          }}>
            <h2 style={{
              fontSize: '2.5rem',
              marginBottom: '3rem',
              color: 'white',
              textAlign: 'center'
            }}>
              Our Values
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '2rem'
            }}>
              {[
                {
                  icon: '🔒',
                  title: 'Privacy First',
                  description: 'Your data is yours. We prioritize security and never compromise on privacy.'
                },
                {
                  icon: '⚡',
                  title: 'Innovation',
                  description: 'We constantly push the boundaries of what\'s possible with AI technology.'
                },
                {
                  icon: '🤝',
                  title: 'Accessibility',
                  description: 'Making advanced AI accessible to everyone, regardless of technical expertise.'
                },
                {
                  icon: '🎯',
                  title: 'Accuracy',
                  description: 'Delivering precise, reliable results you can trust for important decisions.'
                }
              ].map((value, index) => (
                <div key={index} style={{
                  textAlign: 'center',
                  padding: '1.5rem'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{value.icon}</div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: '#667eea' }}>
                    {value.title}
                  </h3>
                  <p style={{ color: '#ccc', lineHeight: '1.6' }}>
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact CTA */}
          <div style={{
            textAlign: 'center',
            backgroundColor: '#111',
            padding: '3rem',
            borderRadius: '15px',
            border: '2px solid #667eea'
          }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'white' }}>
              Want to Learn More?
            </h3>
            <p style={{ fontSize: '1.1rem', color: '#ccc', marginBottom: '2rem' }}>
              Get in touch with our team to discuss partnerships, enterprise solutions, or just to say hello!
            </p>
            <button 
              onClick={() => window.location.href = '/contact'}
              style={{
                padding: '1rem 2rem',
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
              Contact Us
            </button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default About;
