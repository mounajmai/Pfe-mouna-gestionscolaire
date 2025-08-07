<?php

namespace App\Controller;

use App\Repository\UserRepository;
use App\Repository\SubjectRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/api/dashboard')]
class DashboardController extends AbstractController
{
    #[Route('/stats', name: 'dashboard_stats', methods: ['GET'])]
    public function getStats(
        UserRepository $userRepository,
        SubjectRepository $subjectRepository
    ): JsonResponse {
        // Récupérer le nombre d'enseignants (rôle TEACHER)
        $teacherCount = $userRepository->count(['role' => 'TEACHER']);

        // Récupérer le nombre d'étudiants (rôle STUDENT)
        $studentCount = $userRepository->count(['role' => 'STUDENT']);

        // Récupérer le nombre de matières
        $subjectCount = $subjectRepository->count([]);

        return $this->json([
            'teachers' => ['total' => $teacherCount],
            'students' => ['total' => $studentCount],
            'subjects' => ['total' => $subjectCount],
        ]);
    }
}