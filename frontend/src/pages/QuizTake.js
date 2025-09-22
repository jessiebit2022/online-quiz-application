import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Timer from '../components/Timer';

const QuizTake = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [startTime] = useState(Date.now());

  useEffect(() => {
    fetchQuiz();
  }, [id]);

  const fetchQuiz = async () => {
    try {
      const response = await axios.get(`/quizzes/${id}`);
      setQuiz(response.data);
    } catch (error) {
      setError('Failed to load quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers({
      ...answers,
      [questionId]: answer
    });
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    if (submitting) return;
    
    setSubmitting(true);
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);

    try {
      const response = await axios.post(`/quizzes/${id}/submit`, {
        answers,
        timeSpent
      });
      
      navigate(`/result/${response.data.id}`);
    } catch (error) {
      setError('Failed to submit quiz');
      setSubmitting(false);
    }
  };

  const handleTimeUp = () => {
    handleSubmit();
  };

  if (loading) {
    return <div>Loading quiz...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (!quiz) {
    return <div>Quiz not found</div>;
  }

  const question = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

  return (
    <div>
      {quiz.timeLimit && (
        <Timer timeLimit={quiz.timeLimit} onTimeUp={handleTimeUp} />
      )}
      
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div className="question-container">
        <div className="question-number">
          Question {currentQuestion + 1} of {quiz.questions.length}
        </div>
        
        <h2 className="question-text">{question.questionText}</h2>
        
        <div>
          {question.type === 'multiple_choice' && (
            <div>
              {question.answers.map(answer => (
                <label key={answer.id} className={`answer-option ${answers[question.id] === answer.id ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={answer.id}
                    checked={answers[question.id] === answer.id}
                    onChange={() => handleAnswerChange(question.id, answer.id)}
                    style={{ marginRight: '0.5rem' }}
                  />
                  {answer.answerText}
                </label>
              ))}
            </div>
          )}
          
          {question.type === 'true_false' && (
            <div>
              <label className={`answer-option ${answers[question.id] === 'true' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value="true"
                  checked={answers[question.id] === 'true'}
                  onChange={() => handleAnswerChange(question.id, 'true')}
                  style={{ marginRight: '0.5rem' }}
                />
                True
              </label>
              <label className={`answer-option ${answers[question.id] === 'false' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value="false"
                  checked={answers[question.id] === 'false'}
                  onChange={() => handleAnswerChange(question.id, 'false')}
                  style={{ marginRight: '0.5rem' }}
                />
                False
              </label>
            </div>
          )}
          
          {question.type === 'short_answer' && (
            <input
              type="text"
              value={answers[question.id] || ''}
              onChange={(e) => handleAnswerChange(question.id, e.target.value)}
              className="form-input"
              placeholder="Enter your answer..."
            />
          )}
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="btn btn-outline"
          >
            Previous
          </button>
          
          {currentQuestion === quiz.questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="btn btn-success"
            >
              {submitting ? 'Submitting...' : 'Submit Quiz'}
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="btn btn-primary"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizTake;