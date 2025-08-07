<?php

namespace App\Controller;

use App\Entity\User;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;
use Symfony\Component\Serializer\SerializerInterface;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[Route('/api/teachers', name: 'api_teachers_')]
#[IsGranted('ROLE_ADMIN')]
class TeacherController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $entityManager,
        private UserPasswordHasherInterface $passwordHasher,
        private ValidatorInterface $validator,
        private SerializerInterface $serializer,
        private UserRepository $userRepository
    ) {}

    #[Route('', name: 'list', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $page = max(1, $request->query->getInt('page', 1));
        $limit = min(100, max(1, $request->query->getInt('limit', 10)));
        $status = $request->query->get('status');
        $subject = $request->query->get('subject');
        $search = $request->query->get('search');

        $queryBuilder = $this->userRepository->createQueryBuilder('u')
            ->andWhere('u.role = :role')
            ->setParameter('role', 'teacher')
            ->orderBy('u.name', 'ASC');

        // Filtres
        if ($status) {
            $queryBuilder->andWhere('u.status = :status')
                ->setParameter('status', $status);
        }

        if ($subject) {
            $queryBuilder->andWhere('u.subject = :subject')
                ->setParameter('subject', $subject);
        }

        if ($search) {
            $queryBuilder->andWhere('u.name LIKE :search OR u.email LIKE :search')
                ->setParameter('search', '%' . $search . '%');
        }

        // Pagination
        $totalQuery = clone $queryBuilder;
        $total = $totalQuery->select('COUNT(u.id)')->getQuery()->getSingleScalarResult();

        $teachers = $queryBuilder
            ->setFirstResult(($page - 1) * $limit)
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult();

        $teachersData = $this->serializer->serialize($teachers, 'json', ['groups' => ['user:read']]);

        return new JsonResponse([
            'data' => json_decode($teachersData, true),
            'pagination' => [
                'page' => $page,
                'limit' => $limit,
                'total' => $total,
                'pages' => ceil($total / $limit)
            ]
        ]);
    }

    #[Route('/{id}', name: 'show', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function show(int $id): JsonResponse
    {
        $teacher = $this->userRepository->findOneBy(['id' => $id, 'role' => 'teacher']);

        if (!$teacher) {
            return new JsonResponse(['error' => 'Enseignant non trouvé'], 404);
        }

        $teacherData = $this->serializer->serialize($teacher, 'json', ['groups' => ['user:read']]);

        return new JsonResponse(json_decode($teacherData, true));
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        // Validation des données requises
        if (!isset($data['email']) || !isset($data['password']) || !isset($data['name']) || !isset($data['subject'])) {
            return new JsonResponse([
                'error' => 'Email, password, name et subject sont requis'
            ], 400);
        }

        // Vérifier si l'utilisateur existe déjà
        $existingUser = $this->userRepository->findOneBy(['email' => $data['email']]);
        if ($existingUser) {
            return new JsonResponse([
                'error' => 'Un utilisateur avec cet email existe déjà'
            ], 409);
        }

        // Créer un nouvel enseignant
        $teacher = new User();
        $teacher->setEmail($data['email']);
        $teacher->setName($data['name']);
        $teacher->setRole('teacher');
        $teacher->setSubject($data['subject']);
        $teacher->setStatus($data['status'] ?? 'active');

        // Champs optionnels
        if (isset($data['phone'])) {
            $teacher->setPhone($data['phone']);
        }

        // Hasher le mot de passe
        $hashedPassword = $this->passwordHasher->hashPassword($teacher, $data['password']);
        $teacher->setPassword($hashedPassword);

        // Valider l'entité
        $errors = $this->validator->validate($teacher);
        if (count($errors) > 0) {
            $errorMessages = [];
            foreach ($errors as $error) {
                $errorMessages[] = $error->getMessage();
            }
            return new JsonResponse([
                'error' => 'Erreurs de validation',
                'details' => $errorMessages
            ], 400);
        }

        // Sauvegarder en base
        $this->entityManager->persist($teacher);
        $this->entityManager->flush();

        // Retourner les données de l'enseignant
        $teacherData = $this->serializer->serialize($teacher, 'json', ['groups' => ['user:read']]);

        return new JsonResponse([
            'message' => 'Enseignant créé avec succès',
            'data' => json_decode($teacherData, true)
        ], 201);
    }

    #[Route('/{id}', name: 'update', methods: ['PUT'], requirements: ['id' => '\d+'])]
    public function update(int $id, Request $request): JsonResponse
    {
        $teacher = $this->userRepository->findOneBy(['id' => $id, 'role' => 'teacher']);

        if (!$teacher) {
            return new JsonResponse(['error' => 'Enseignant non trouvé'], 404);
        }

        $data = json_decode($request->getContent(), true);

        // Mettre à jour les champs autorisés
        if (isset($data['name'])) {
            $teacher->setName($data['name']);
        }

        if (isset($data['email'])) {
            // Vérifier si l'email n'est pas déjà utilisé par un autre utilisateur
            $existingUser = $this->userRepository->findOneBy(['email' => $data['email']]);
            if ($existingUser && $existingUser->getId() !== $teacher->getId()) {
                return new JsonResponse([
                    'error' => 'Un utilisateur avec cet email existe déjà'
                ], 409);
            }
            $teacher->setEmail($data['email']);
        }

        if (isset($data['subject'])) {
            $teacher->setSubject($data['subject']);
        }

        if (isset($data['phone'])) {
            $teacher->setPhone($data['phone']);
        }

        if (isset($data['status'])) {
            $teacher->setStatus($data['status']);
        }

        // Mettre à jour le mot de passe si fourni
        if (isset($data['password']) && !empty($data['password'])) {
            $hashedPassword = $this->passwordHasher->hashPassword($teacher, $data['password']);
            $teacher->setPassword($hashedPassword);
        }

        $teacher->setUpdatedAt(new \DateTimeImmutable());

        // Valider l'entité
        $errors = $this->validator->validate($teacher);
        if (count($errors) > 0) {
            $errorMessages = [];
            foreach ($errors as $error) {
                $errorMessages[] = $error->getMessage();
            }
            return new JsonResponse([
                'error' => 'Erreurs de validation',
                'details' => $errorMessages
            ], 400);
        }

        $this->entityManager->flush();

        $teacherData = $this->serializer->serialize($teacher, 'json', ['groups' => ['user:read']]);

        return new JsonResponse([
            'message' => 'Enseignant mis à jour avec succès',
            'data' => json_decode($teacherData, true)
        ]);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function delete(int $id): JsonResponse
    {
        $teacher = $this->userRepository->findOneBy(['id' => $id, 'role' => 'teacher']);

        if (!$teacher) {
            return new JsonResponse(['error' => 'Enseignant non trouvé'], 404);
        }

        $this->entityManager->remove($teacher);
        $this->entityManager->flush();

        return new JsonResponse([
            'message' => 'Enseignant supprimé avec succès'
        ]);
    }

    #[Route('/stats', name: 'stats', methods: ['GET'])]
    public function stats(): JsonResponse
    {
        $stats = [
            'total' => $this->userRepository->countByRole('teacher'),
            'active' => $this->userRepository->countActiveByRole('teacher'),
            'inactive' => $this->userRepository->countByRole('teacher') - $this->userRepository->countActiveByRole('teacher'),
        ];

        // Statistiques par matière
        $subjectStats = $this->entityManager->createQuery('
            SELECT u.subject, COUNT(u.id) as count
            FROM App\Entity\User u
            WHERE u.role = :role AND u.subject IS NOT NULL
            GROUP BY u.subject
            ORDER BY count DESC
        ')
        ->setParameter('role', 'teacher')
        ->getResult();

        $stats['by_subject'] = $subjectStats;

        return new JsonResponse($stats);
    }

    #[Route('/subjects', name: 'subjects', methods: ['GET'])]
    public function subjects(): JsonResponse
    {
        $subjects = $this->entityManager->createQuery('
            SELECT DISTINCT u.subject
            FROM App\Entity\User u
            WHERE u.role = :role AND u.subject IS NOT NULL
            ORDER BY u.subject ASC
        ')
        ->setParameter('role', 'teacher')
        ->getResult();

        $subjectList = array_map(function($item) {
            return $item['subject'];
        }, $subjects);

        return new JsonResponse($subjectList);
    }
}

