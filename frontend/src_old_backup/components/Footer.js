import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <div style={styles.content}>
          <div>
            <h3>Urban Threads</h3>
            <p>Men's Casual Wear</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul style={styles.list}>
              <li>About Us</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>
          <div>
            <h4>Categories</h4>
            <ul style={styles.list}>
              <li>Shirts</li>
              <li>Jeans</li>
              <li>T-Shirts</li>
              <li>Jackets</li>
            </ul>
          </div>
        </div>
        <div style={styles.copyright}>
          <p>&copy; 2024 Urban Threads. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#333',
    color: 'white',
    padding: '40px 0 20px',
    marginTop: '50px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '30px',
    marginBottom: '30px',
  },
  list: {
    listStyle: 'none',
    padding: 0,
  },
  list: {
    listStyle: 'none',
    padding: 0,
  },
  copyright: {
    textAlign: 'center',
    paddingTop: '20px',
    borderTop: '1px solid #555',
  },
};

export default Footer;

