import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BookList from './components/BookList';
import { booksData } from './data/books';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const filteredBooks = booksData.filter(book => 
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app-layout">
      <Header />
      <main className="main-content">
        <Hero onSearch={handleSearch} />
        
        <div className="container" id="books">
          <div className="section-title">
            <h2>{searchQuery ? 'Search Results' : 'Featured Books'}</h2>
            {!searchQuery && <a href="#books" className="view-all">View All Collection</a>}
          </div>
          
          <BookList books={filteredBooks} />
          
          {filteredBooks.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
              <h3>No books found matching "{searchQuery}"</h3>
            </div>
          )}
        </div>
      </main>
      
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Digital Library System. Built with &hearts; by Antigravity.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
