<?php

namespace App\Controller;

use App\Entity\Quiz;
use App\Entity\QuizResult;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Serializer\SerializerInterface;

#[Route('/api/quizzes')]
class QuizController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $entityManager,
        private SerializerInterface $serializer
    ) {}

    #[Route('', name: 'quiz_list', methods: ['GET'])]
    public function list(): JsonResponse
    {
        $quizzes = $this->entityManager->getRepository(Quiz::class)
            ->findBy(['isActive' => true], ['createdAt' => 'DESC']);

        $data = [];
        foreach ($quizzes as $quiz) {
            $data[] = [
                'id' => $quiz->getId(),
                'title' => $quiz->getTitle(),
                'description' => $quiz->getDescription(),
                'timeLimit' => $quiz->getTimeLimit(),
                'questionCount' => $quiz->getQuestions()->count(),
                'createdAt' => $quiz->getCreatedAt()->format('Y-m-d H:i:s')
            ];
        }

        return $this->json($data);
    }

    #[Route('/{id}', name: 'quiz_show', methods: ['GET'])]
    public function show(Quiz $quiz): JsonResponse
    {
        $data = [
            'id' => $quiz->getId(),
            'title' => $quiz->getTitle(),
            'description' => $quiz->getDescription(),
            'timeLimit' => $quiz->getTimeLimit(),
            'questions' => []
        ];

        foreach ($quiz->getQuestions() as $question) {
            $questionData = [
                'id' => $question->getId(),
                'questionText' => $question->getQuestionText(),
                'type' => $question->getType(),
                'points' => $question->getPoints(),
                'orderIndex' => $question->getOrderIndex(),
                'answers' => []
            ];

            foreach ($question->getAnswers() as $answer) {
                $questionData['answers'][] = [
                    'id' => $answer->getId(),
                    'answerText' => $answer->getAnswerText(),
                    // Don't include isCorrect for security
                ];
            }

            $data['questions'][] = $questionData;
        }

        // Sort questions by order
        usort($data['questions'], fn($a, $b) => $a['orderIndex'] <=> $b['orderIndex']);

        return $this->json($data);
    }

    #[Route('/{id}/submit', name: 'quiz_submit', methods: ['POST'])]
    public function submit(Quiz $quiz, Request $request): JsonResponse
    {
        $user = $this->getUser();
        $data = json_decode($request->getContent(), true);
        
        $userAnswers = $data['answers'] ?? [];
        $timeSpent = $data['timeSpent'] ?? null;

        $score = 0;
        $totalPoints = 0;
        $correctAnswers = [];

        foreach ($quiz->getQuestions() as $question) {
            $totalPoints += $question->getPoints();
            $questionId = $question->getId();
            $userAnswer = $userAnswers[$questionId] ?? null;

            $isCorrect = false;
            
            if ($question->getType() === 'multiple_choice') {
                foreach ($question->getAnswers() as $answer) {
                    if ($answer->getIsCorrect() && $answer->getId() == $userAnswer) {
                        $isCorrect = true;
                        break;
                    }
                }
            } elseif ($question->getType() === 'true_false') {
                foreach ($question->getAnswers() as $answer) {
                    if ($answer->getIsCorrect() && $answer->getAnswerText() === $userAnswer) {
                        $isCorrect = true;
                        break;
                    }
                }
            } elseif ($question->getType() === 'short_answer') {
                foreach ($question->getAnswers() as $answer) {
                    if ($answer->getIsCorrect() && 
                        strtolower(trim($answer->getAnswerText())) === strtolower(trim($userAnswer))) {
                        $isCorrect = true;
                        break;
                    }
                }
            }

            if ($isCorrect) {
                $score += $question->getPoints();
            }

            $correctAnswers[$questionId] = $isCorrect;
        }

        $result = new QuizResult();
        $result->setUser($user);
        $result->setQuiz($quiz);
        $result->setScore($score);
        $result->setTotalPoints($totalPoints);
        $result->setTimeSpent($timeSpent);
        $result->setAnswers($userAnswers);

        $this->entityManager->persist($result);
        $this->entityManager->flush();

        return $this->json([
            'id' => $result->getId(),
            'score' => $score,
            'totalPoints' => $totalPoints,
            'percentage' => $result->getPercentage(),
            'timeSpent' => $timeSpent,
            'correctAnswers' => $correctAnswers
        ]);
    }
}