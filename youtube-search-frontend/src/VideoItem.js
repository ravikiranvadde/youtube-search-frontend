// src/VideoItem.js
import React from 'react';
import './VideoItem.css';

const VideoItem = ({ video }) => {
  const videoId = video.id.videoId || video.id; // Support different formats
  const videoUrl = `https://www.youtube.com/embed/${videoId}`;

  return (
    <div className="video-item">
      <iframe
        width="100%"
        height="315"
        src={videoUrl}
        title={video.snippet.title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
      <h4>{video.snippet.title}</h4>
      <p>{video.snippet.description}</p>
    </div>
  );
};

export default VideoItem;
