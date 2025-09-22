import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      const response = await axios.get('/quizzes');
      setQuizzes(response.data);
    } catch (error) {
      setError('Failed to load quizzes');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading quizzes...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div>
      <h1>Available Quizzes</h1>
      
      {quizzes.length === 0 ? (
        <div className="card">
          <p>No quizzes available at the moment.</p>
        </div>
      ) : (
        <div className="quiz-grid">
          {quizzes.map(quiz => (
            <div key={quiz.id} className="quiz-card">
              <h3 className="card-title">{quiz.title}</h3>
              <p className="card-text">{quiz.description}</p>
              
              <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#666' }}>
                  <span>Questions: {quiz.questionCount}</span>
                  {quiz.timeLimit && (
                    <span>Time: {quiz.timeLimit} min</span>
                  )}
                </div>
              </div>
              
              <Link 
                to={`/quiz/${quiz.id}`} 
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Start Quiz
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuizList;