import React from "react";
import "./NotFound.css"; // Import the CSS file

function NotFound() {
  return (
    <div className="notfound-container">
      <div className="notfound-content">
        <h1>404</h1>
        <p>Oops! The page you are looking for does not exist.</p>
        <a href="/" className="home-btn">
          Go Home
        </a>
      </div>
    </div>
  );
}

export default NotFound;
