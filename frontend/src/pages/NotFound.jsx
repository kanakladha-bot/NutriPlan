import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="container" style={{ padding: "100px 24px", textAlign: "center" }}>
      <p className="eyebrow">404</p>
      <h1>This plate is empty</h1>
      <p className="muted">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Back to home</Link>
    </div>
  );
};

export default NotFound;
