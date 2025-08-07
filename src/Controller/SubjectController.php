<?php

namespace App\Controller;

use App\Entity\Subject;
use App\Repository\SubjectRepository;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/subject')]
class SubjectController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $entityManager,
        private SubjectRepository $subjectRepository,
        private UserRepository $userRepository,
        private ValidatorInterface $validator
    ) {}

    #[Route('', name: 'subject_list', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function list(Request $request): JsonResponse
    {
        try {
            $page = max(1, $request->query->getInt('page', 1));
            $limit = min(50, max(1, $request->query->getInt('limit', 10)));

            $filters = [
                'search' => $request->query->get('search'),
                'status' => $request->query->get('status'),
                'teacher' => $request->query->get('teacher'),
                'class' => $request->query->get('class'),
                'isMainSubject' => $request->query->get('isMainSubject') ? filter_var($request->query->get('isMainSubject'), FILTER_VALIDATE_BOOLEAN) : null,
                'parentSubject' => $request->query->get('parentSubject'),
                'orderBy' => $request->query->get('orderBy', 'name'),
                'orderDirection' => $request->query->get('orderDirection', 'ASC')
            ];

            $result = $this->subjectRepository->findWithFilters($filters, $page, $limit);

            $subjects = array_map(fn(Subject $subject) => $this->serializeSubject($subject, true), $result['data']);

            return new JsonResponse([
                'success' => true,
                'data' => $subjects,
                'pagination' => $result['pagination']
            ]);

        } catch (\Exception $e) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Erreur lors de la récupération des matières: ' . $e->getMessage()
            ], 500);
        }
    }

    #[Route('/{id<\d+>}', name: 'subject_show', methods: ['GET'])]
#[IsGranted('ROLE_USER')]
public function show(int $id): JsonResponse
{
    try {
        $subject = $this->subjectRepository->find($id);

        if (!$subject) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Matière non trouvée.'
            ], JsonResponse::HTTP_NOT_FOUND);
        }

        return new JsonResponse([
            'success' => true,
            'data' => $this->serializeSubject($subject, true)
        ], JsonResponse::HTTP_OK);

    } catch (\Throwable $e) {
        return new JsonResponse([
            'success' => false,
            'message' => 'Erreur lors de la récupération de la matière.',
            'details' => $e->getMessage()
        ], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
    }
}


    #[Route('', name: 'subject_create', methods: ['POST'])]
    #[IsGranted('ROLE_ADMIN')]
    public function create(Request $request): JsonResponse
    {
        try {
            $data = json_decode($request->getContent(), true);

            if (!$data) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Données JSON invalides'
                ], 400);
            }

            $requiredFields = ['name', 'code'];
            foreach ($requiredFields as $field) {
                if (empty($data[$field])) {
                    return new JsonResponse([
                        'success' => false,
                        'message' => "Le champ '$field' est obligatoire"
                    ], 400);
                }
            }

            if ($this->subjectRepository->codeExists($data['code'])) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Ce code de matière existe déjà'
                ], 400);
            }

            $subject = new Subject();
            $subject->setName($data['name']);
            $subject->setCode($data['code']);
            $subject->setDescription($data['description'] ?? null);
            $subject->setCoefficient($data['coefficient'] ?? 1);
            $subject->setStatus($data['status'] ?? 'active');
            $subject->setClass($data['class'] ?? null);
            $subject->setStudentCount($data['studentCount'] ?? 0);
            $subject->setSchedule($data['schedule'] ?? null);

            if (!empty($data['teacherId'])) {
                $teacher = $this->userRepository->find($data['teacherId']);
                if (!$teacher || !in_array('ROLE_TEACHER', $teacher->getRoles())) {
                    return new JsonResponse([
                        'success' => false,
                        'message' => 'Enseignant non trouvé ou invalide'
                    ], 400);
                }
                $subject->setTeacher($teacher);
            }

            if (!empty($data['parentSubjectId'])) {
                $parentSubject = $this->subjectRepository->find($data['parentSubjectId']);
                if (!$parentSubject) {
                    return new JsonResponse([
                        'success' => false,
                        'message' => 'Matière parent non trouvée'
                    ], 400);
                }
                $subject->setParentSubject($parentSubject);
            }

            $errors = $this->validator->validate($subject);
            if (count($errors) > 0) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Erreurs de validation',
                    'errors' => array_map(fn($error) => $error->getMessage(), iterator_to_array($errors))
                ], 400);
            }

            $this->entityManager->persist($subject);
            $this->entityManager->flush();

            return new JsonResponse([
                'success' => true,
                'message' => 'Matière créée avec succès',
                'data' => $this->serializeSubject($subject, true)
            ], 201);

        } catch (\Exception $e) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Erreur lors de la création de la matière : ' . $e->getMessage()
            ], 500);
        }
    }

    #[Route('/{id}', name: 'subject_update', methods: ['PUT'])]
    #[IsGranted('ROLE_ADMIN')]
    public function update(int $id, Request $request): JsonResponse
    {
        try {
            $subject = $this->subjectRepository->find($id);

            if (!$subject) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Matière non trouvée'
                ], 404);
            }

            $data = json_decode($request->getContent(), true);

            if (!$data) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Données JSON invalides'
                ], 400);
            }

            if (isset($data['code']) && $data['code'] !== $subject->getCode()) {
                if ($this->subjectRepository->codeExists($data['code'], $subject->getId())) {
                    return new JsonResponse([
                        'success' => false,
                        'message' => 'Ce code de matière existe déjà'
                    ], 400);
                }
            }

            if (isset($data['name'])) $subject->setName($data['name']);
            if (isset($data['code'])) $subject->setCode($data['code']);
            if (isset($data['description'])) $subject->setDescription($data['description']);
            if (isset($data['coefficient'])) $subject->setCoefficient($data['coefficient']);
            if (isset($data['status'])) $subject->setStatus($data['status']);
            if (isset($data['class'])) $subject->setClass($data['class']);
            if (isset($data['studentCount'])) $subject->setStudentCount($data['studentCount']);
            if (isset($data['schedule'])) $subject->setSchedule($data['schedule']);

            if (isset($data['teacherId'])) {
                if ($data['teacherId']) {
                    $teacher = $this->userRepository->find($data['teacherId']);
                    if (!$teacher || !in_array('ROLE_TEACHER', $teacher->getRoles())) {
                        return new JsonResponse([
                            'success' => false,
                            'message' => 'Enseignant non trouvé ou invalide'
                        ], 400);
                    }
                    $subject->setTeacher($teacher);
                } else {
                    $subject->setTeacher(null);
                }
            }

            if (isset($data['parentSubjectId'])) {
                if ($data['parentSubjectId']) {
                    $parentSubject = $this->subjectRepository->find($data['parentSubjectId']);
                    if (!$parentSubject) {
                        return new JsonResponse([
                            'success' => false,
                            'message' => 'Matière parent non trouvée'
                        ], 400);
                    }
                    if ($parentSubject->getId() === $subject->getId()) {
                        return new JsonResponse([
                            'success' => false,
                            'message' => 'Une matière ne peut pas être sa propre parent'
                        ], 400);
                    }
                    $subject->setParentSubject($parentSubject);
                } else {
                    $subject->setParentSubject(null);
                }
            }

            $subject->setUpdatedAt(new \DateTimeImmutable());

            $errors = $this->validator->validate($subject);
            if (count($errors) > 0) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Erreurs de validation',
                    'errors' => array_map(fn($error) => $error->getMessage(), iterator_to_array($errors))
                ], 400);
            }

            $this->entityManager->flush();

            return new JsonResponse([
                'success' => true,
                'message' => 'Matière mise à jour avec succès',
                'data' => $this->serializeSubject($subject, true)
            ]);

        } catch (\Exception $e) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Erreur lors de la mise à jour de la matière: ' . $e->getMessage()
            ], 500);
        }
    }

    #[Route('/{id}', name: 'subject_delete', methods: ['DELETE'])]
    #[IsGranted('ROLE_ADMIN')]
    public function delete(int $id): JsonResponse
    {
        try {
            $subject = $this->subjectRepository->find($id);

            if (!$subject) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Matière non trouvée'
                ], 404);
            }

            if ($subject->hasSubSubjects()) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Impossible de supprimer une matière qui a des sous-matières. Supprimez d\'abord les sous-matières.'
                ], 400);
            }

            // TODO: Vérifier s'il y a des quiz associés

            $this->entityManager->remove($subject);
            $this->entityManager->flush();

            return new JsonResponse([
                'success' => true,
                'message' => 'Matière supprimée avec succès'
            ]);

        } catch (\Exception $e) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Erreur lors de la suppression de la matière: ' . $e->getMessage()
            ], 500);
        }
    }

    #[Route('/{id}/duplicate', name: 'subject_duplicate', methods: ['POST'])]
    #[IsGranted('ROLE_ADMIN')]
    public function duplicate(int $id, Request $request): JsonResponse
    {
        try {
            $originalSubject = $this->subjectRepository->find($id);

            if (!$originalSubject) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Matière non trouvée'
                ], 404);
            }

            $data = json_decode($request->getContent(), true);
            $newName = $data['name'] ?? null;
            $newCode = $data['code'] ?? null;

            if ($newCode && $this->subjectRepository->codeExists($newCode)) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Ce code de matière existe déjà'
                ], 400);
            }

            $newSubject = $this->subjectRepository->duplicateSubject($originalSubject, $newName, $newCode);

            return new JsonResponse([
                'success' => true,
                'message' => 'Matière dupliquée avec succès',
                'data' => $this->serializeSubject($newSubject, true)
            ], 201);

        } catch (\Exception $e) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Erreur lors de la duplication de la matière: ' . $e->getMessage()
            ], 500);
        }
    }

    #[Route('/main', name: 'subject_main', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function getMainSubjects(): JsonResponse
    {
        try {
            $mainSubjects = $this->subjectRepository->findMainSubjects();

            $data = array_map(fn(Subject $subject) => $this->serializeSubject($subject, true), $mainSubjects);

            return new JsonResponse([
                'success' => true,
                'data' => $data
            ]);

        } catch (\Exception $e) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Erreur lors de la récupération des matières principales: ' . $e->getMessage()
            ], 500);
        }
    }

    #[Route('/{id}/sub-subjects', name: 'subject_sub_subjects', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function getSubSubjects(int $id): JsonResponse
    {
        try {
            $parentSubject = $this->subjectRepository->find($id);

            if (!$parentSubject) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Matière non trouvée'
                ], 404);
            }

            $subSubjects = $this->subjectRepository->findSubSubjects($parentSubject);

            $data = array_map(fn(Subject $subject) => $this->serializeSubject($subject, true), $subSubjects);

            return new JsonResponse([
                'success' => true,
                'data' => $data
            ]);

        } catch (\Exception $e) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Erreur lors de la récupération des sous-matières: ' . $e->getMessage()
            ], 500);
        }
    }

    #[Route('/hierarchy', name: 'subject_hierarchy', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function getHierarchy(): JsonResponse
    {
        try {
            $hierarchy = $this->subjectRepository->findHierarchy();

            $data = array_map(function($item) {
                return [
                    'subject' => $this->serializeSubject($item['subject'], false),
                    'subSubjects' => array_map(fn(Subject $subSubject) => $this->serializeSubject($subSubject, false), $item['subSubjects'])
                ];
            }, $hierarchy);

            return new JsonResponse([
                'success' => true,
                'data' => $data
            ]);

        } catch (\Exception $e) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Erreur lors de la récupération de la hiérarchie: ' . $e->getMessage()
            ], 500);
        }
    }

    #[Route('/stats', name: 'subject_stats', methods: ['GET'])]
public function stats(): JsonResponse
{
    try {
        $stats = [];

        // Total
        $stats['total'] = $this->subjectRepository->createQueryBuilder('s')
            ->select('COUNT(s.id)')
            ->getQuery()
            ->getSingleScalarResult();

        // Principales
        $stats['main'] = $this->subjectRepository->createQueryBuilder('s')
            ->select('COUNT(s.id)')
            ->where('s.parentSubject IS NULL')
            ->getQuery()
            ->getSingleScalarResult();

        // Sous-matières
        $stats['sub'] = $this->subjectRepository->createQueryBuilder('s')
            ->select('COUNT(s.id)')
            ->where('s.parentSubject IS NOT NULL')
            ->getQuery()
            ->getSingleScalarResult();

        // Répartition par statut
        $statusStats = $this->entityManager->createQuery('
            SELECT s.status, COUNT(s.id) as count
            FROM App\Entity\Subject s
            GROUP BY s.status
        ')
        ->getResult();

        $stats['by_status'] = array_column($statusStats, 'count', 'status');

        // Répartition par classe
        $classStats = $this->entityManager->createQuery('
            SELECT s.class, COUNT(s.id) as count
            FROM App\Entity\Subject s
            WHERE s.class IS NOT NULL
            GROUP BY s.class
            ORDER BY count DESC
        ')
        ->getResult();

        $stats['by_class'] = $classStats;

        return new JsonResponse($stats);
    } catch (\Exception $e) {
        return new JsonResponse([
            'error' => 'Erreur lors de la récupération des statistiques',
            'details' => $e->getMessage(),
        ], 500);
    }
}

    #[Route('/search', name: 'subject_search', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function search(Request $request): JsonResponse
    {
        try {
            $searchTerm = $request->query->get('q');
            $limit = min(50, max(1, $request->query->getInt('limit', 20)));

            if (empty($searchTerm)) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Terme de recherche requis'
                ], 400);
            }

            $subjects = $this->subjectRepository->searchByText($searchTerm, $limit);

            $data = array_map(fn(Subject $subject) => $this->serializeSubject($subject, false), $subjects);

            return new JsonResponse([
                'success' => true,
                'data' => $data
            ]);

        } catch (\Exception $e) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Erreur lors de la recherche: ' . $e->getMessage()
            ], 500);
        }
    }

    #[Route('/teacher/{teacherId}', name: 'subject_by_teacher', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function getByTeacher(int $teacherId): JsonResponse
    {
        try {
            $teacher = $this->userRepository->find($teacherId);

            if (!$teacher || !in_array('ROLE_TEACHER', $teacher->getRoles())) {
                return new JsonResponse([
                    'success' => false,
                    'message' => 'Enseignant non trouvé'
                ], 404);
            }

            $subjects = $this->subjectRepository->findByTeacher($teacher);

            $data = array_map(fn(Subject $subject) => $this->serializeSubject($subject, true), $subjects);

            return new JsonResponse([
                'success' => true,
                'data' => $data
            ]);

        } catch (\Exception $e) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Erreur lors de la récupération des matières par enseignant: ' . $e->getMessage()
            ], 500);
        }
    }

    #[Route('/advanced-search', name: 'subject_advanced_search', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function advancedSearch(Request $request): JsonResponse
    {
        try {
            $filters = [
                'name' => $request->query->get('name'),
                'code' => $request->query->get('code'),
                'teacher' => $request->query->get('teacher'),
                'class' => $request->query->get('class'),
                'status' => $request->query->get('status'),
                'minCoefficient' => $request->query->get('minCoefficient'),
                'maxCoefficient' => $request->query->get('maxCoefficient'),
            ];

            $result = $this->subjectRepository->advancedSearch($filters);

            $data = array_map(fn(Subject $subject) => $this->serializeSubject($subject, true), $result);

            return new JsonResponse([
                'success' => true,
                'data' => $data
            ]);
        } catch (\Exception $e) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Erreur lors de la recherche avancée: ' . $e->getMessage()
            ], 500);
        }
    }

    // Sérialisation de la matière pour réponse JSON
    private function serializeSubject(Subject $subject, bool $detailed = false): array
    {
        $data = [
            'id' => $subject->getId(),
            'name' => $subject->getName(),
            'code' => $subject->getCode(),
            'description' => $subject->getDescription(),
            'coefficient' => $subject->getCoefficient(),
            'status' => $subject->getStatus(),
            'class' => $subject->getClass(),
            'studentCount' => $subject->getStudentCount(),
            'schedule' => $subject->getSchedule(),
        ];

        if ($detailed) {
            $data['teacher'] = $subject->getTeacher() ? [
                'id' => $subject->getTeacher()->getId(),
                'username' => $subject->getTeacher()->getUsername(),
                'email' => $subject->getTeacher()->getEmail(),
            ] : null;

            $data['parentSubject'] = $subject->getParentSubject() ? [
                'id' => $subject->getParentSubject()->getId(),
                'name' => $subject->getParentSubject()->getName(),
                'code' => $subject->getParentSubject()->getCode(),
            ] : null;

            $data['createdAt'] = $subject->getCreatedAt()?->format('Y-m-d H:i:s');
            $data['updatedAt'] = $subject->getUpdatedAt()?->format('Y-m-d H:i:s');
        }

        return $data;
    }
}
