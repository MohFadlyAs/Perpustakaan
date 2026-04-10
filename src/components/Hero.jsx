import React, { useState } from 'react';

const Hero = ({ onSearch }) => {
  const [val, setVal] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(val);
  };

  return (
    <section className="hero container" id="home">
      <h1>
        Discover Your Next <br />
        <span className="text-gradient">Great Adventure</span>
      </h1>
      <p>
        Explore over 10,000+ digital books ranging from academic resources, fiction, to everyday self-help guides.
      </p>
      
      <form className="search-bar glass-panel" onSubmit={handleSubmit}>
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search for books, authors, or ISBN..." 
          value={val}
          onChange={(e) => {
            setVal(e.target.value);
            onSearch(e.target.value); // Real-time search
          }}
        />
        <button type="submit" className="search-btn">
          &#128269;
        </button>
      </form>
    </section>
  );
};

export default Hero;
