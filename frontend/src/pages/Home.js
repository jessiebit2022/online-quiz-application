import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div>
      <div className="card">
        <h1 className="card-title">Welcome to Quiz Application</h1>
        <p className="card-text">
          Test your knowledge with our interactive quizzes! Choose from various topics 
          and challenge yourself with timed questions.
        </p>
        
        {user ? (
          <div style={{ marginTop: '2rem' }}>
            <h2>Ready to start?</h2>
            <Link to="/quizzes" className="btn btn-primary">
              Browse Quizzes
            </Link>
          </div>
        ) : (
          <div style={{ marginTop: '2rem' }}>
            <h2>Get Started</h2>
            <p>Create an account or login to start taking quizzes!</p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <Link to="/register" className="btn btn-primary">
                Sign Up
              </Link>
              <Link to="/login" className="btn btn-outline">
                Login
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h2 className="card-title">Features</h2>
        <ul style={{ marginLeft: '1.5rem', lineHeight: '1.8' }}>
          <li>Multiple question types (Multiple Choice, True/False, Short Answer)</li>
          <li>Timed quizzes with countdown timer</li>
          <li>Instant scoring and results</li>
          <li>Track your progress and performance</li>
          <li>Admin panel for creating and managing quizzes</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;