import React, { useState } from 'react';
import SearchBar from './SearchBar';
import VideoList from './VideoList';
import './App.css';
import axios from 'axios';

function App() {
  const [videos, setVideos] = useState([]);
  const [query, setQuery] = useState('');
  const [error, setError] = useState(null);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [prevPageToken, setPrevPageToken] = useState(null);
  const [currentPageToken, setCurrentPageToken] = useState(null);

  const fetchVideos = async (searchTerm, pageToken = '') => {
    setError(null);
    try {
      const response = await axios.get('http://localhost:8080/api/search', {
        params: {
          query: searchTerm,
          pageToken: pageToken || undefined,
        },
      });

      console.log('API response tokens:', {
        nextPageToken: response.data.nextPageToken,
        prevPageToken: response.data.prevPageToken,
      });

      setVideos(response.data.items || []);
      setNextPageToken(response.data.nextPageToken || null);
      setPrevPageToken(response.data.prevPageToken || null);
      setCurrentPageToken(pageToken || null);
    } catch (error) {
      console.error('Error fetching videos:', error);
      setError('Failed to fetch videos. Please try again.');
      setVideos([]);
      setNextPageToken(null);
      setPrevPageToken(null);
      setCurrentPageToken(null);
    }
  };

  const handleSearch = (searchTerm) => {
    setQuery(searchTerm);
    fetchVideos(searchTerm);
  };

  const handleNextPage = () => {
    if (nextPageToken) {
      fetchVideos(query, nextPageToken);
    }
  };

  const handlePrevPage = () => {
    if (prevPageToken) {
      fetchVideos(query, prevPageToken);
    }
  };

  return (
    <div className="App">
      <h1>YouTube Search</h1>
      <SearchBar onSearch={handleSearch} />
      {error && <p className="error">{error}</p>}
      {query && !error && <h2>Results for "{query}"</h2>}
      <VideoList videos={videos} />

      <div className="pagination">
        <button onClick={handlePrevPage} disabled={!prevPageToken}>
          Previous
        </button>
        <button onClick={handleNextPage} disabled={!nextPageToken}>
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
