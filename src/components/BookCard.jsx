import React from 'react';

const BookCard = ({ book }) => {
  return (
    <div className="book-card glass-panel">
      <div className="book-cover-wrapper">
        <img src={book.cover} alt={book.title} className="book-cover" />
        <span className={`book-badge ${!book.available ? 'unavailable' : ''}`}>
          {book.available ? 'Available' : 'Borrowed'}
        </span>
      </div>
      
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
        
        <div className="book-footer">
          <div className="book-rating">
            <span>&#9733;</span> {book.rating} 
            <span className="rating-count">({book.reviews})</span>
          </div>
          <button className="read-btn">
            {book.available ? 'Read Now' : 'Waitlist'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
