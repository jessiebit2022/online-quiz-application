import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const QuizResult = () => {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResult();
  }, [id]);

  const fetchResult = async () => {
    try {
      const response = await axios.get(`/results/${id}`);
      setResult(response.data);
    } catch (error) {
      setError('Failed to load result');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    if (!seconds) return 'N/A';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return { grade: 'A', color: '#27ae60' };
    if (percentage >= 80) return { grade: 'B', color: '#f39c12' };
    if (percentage >= 70) return { grade: 'C', color: '#e67e22' };
    if (percentage >= 60) return { grade: 'D', color: '#e74c3c' };
    return { grade: 'F', color: '#c0392b' };
  };

  if (loading) {
    return <div>Loading result...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (!result) {
    return <div>Result not found</div>;
  }

  const { grade, color } = getGrade(result.percentage);

  return (
    <div>
      <div className="result-summary">
        <h1>Quiz Complete!</h1>
        
        <div className="score-display" style={{ color }}>
          {result.score} / {result.totalPoints}
        </div>
        
        <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
          {result.percentage.toFixed(1)}% - Grade: {grade}
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', margin: '2rem 0' }}>
          <div className="card">
            <h3>Score</h3>
            <p>{result.score} out of {result.totalPoints} points</p>
          </div>
          
          <div className="card">
            <h3>Percentage</h3>
            <p>{result.percentage.toFixed(1)}%</p>
          </div>
          
          <div className="card">
            <h3>Time Spent</h3>
            <p>{formatTime(result.timeSpent)}</p>
          </div>
          
          <div className="card">
            <h3>Grade</h3>
            <p style={{ color, fontSize: '1.5rem', fontWeight: 'bold' }}>{grade}</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/quizzes" className="btn btn-primary">
            Take Another Quiz
          </Link>
          <Link to="/" className="btn btn-outline">
            Back to Home
          </Link>
        </div>
      </div>
      
      {result.correctAnswers && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <h2>Question Review</h2>
          <div style={{ marginTop: '1rem' }}>
            {Object.entries(result.correctAnswers).map(([questionId, isCorrect]) => (
              <div 
                key={questionId}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  padding: '0.5rem',
                  marginBottom: '0.5rem',
                  backgroundColor: isCorrect ? '#d4edda' : '#f8d7da',
                  borderRadius: '4px'
                }}
              >
                <span style={{ 
                  color: isCorrect ? '#155724' : '#721c24',
                  fontWeight: 'bold',
                  marginRight: '0.5rem'
                }}>
                  {isCorrect ? '✓' : '✗'}
                </span>
                <span>Question {questionId}: {isCorrect ? 'Correct' : 'Incorrect'}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizResult;