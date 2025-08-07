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

#[Route('/api/students', name: 'api_students_')]
#[IsGranted('ROLE_ADMIN')]
class StudentController extends AbstractController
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
        $class = $request->query->get('class');
        $search = $request->query->get('search');

        $queryBuilder = $this->userRepository->createQueryBuilder('u')
            ->andWhere('u.role = :role')
            ->setParameter('role', 'student')
            ->orderBy('u.name', 'ASC');

        // Filtres
        if ($status) {
            $queryBuilder->andWhere('u.status = :status')
                ->setParameter('status', $status);
        }

        if ($class) {
            $queryBuilder->andWhere('u.class = :class')
                ->setParameter('class', $class);
        }

        if ($search) {
            $queryBuilder->andWhere('u.name LIKE :search OR u.email LIKE :search')
                ->setParameter('search', '%' . $search . '%');
        }

        // Pagination
        $totalQuery = clone $queryBuilder;
        $total = $totalQuery->select('COUNT(u.id)')->getQuery()->getSingleScalarResult();

        $students = $queryBuilder
            ->setFirstResult(($page - 1) * $limit)
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult();

        $studentsData = $this->serializer->serialize($students, 'json', ['groups' => ['user:read']]);

        return new JsonResponse([
            'data' => json_decode($studentsData, true),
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
        $student = $this->userRepository->findOneBy(['id' => $id, 'role' => 'student']);

        if (!$student) {
            return new JsonResponse(['error' => 'Étudiant non trouvé'], 404);
        }

        $studentData = $this->serializer->serialize($student, 'json', ['groups' => ['user:read']]);

        return new JsonResponse(json_decode($studentData, true));
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        // Validation des données requises
        if (!isset($data['email']) || !isset($data['password']) || !isset($data['name']) || !isset($data['class'])) {
            return new JsonResponse([
                'error' => 'Email, password, name et class sont requis'
            ], 400);
        }

        // Vérifier si l'utilisateur existe déjà
        $existingUser = $this->userRepository->findOneBy(['email' => $data['email']]);
        if ($existingUser) {
            return new JsonResponse([
                'error' => 'Un utilisateur avec cet email existe déjà'
            ], 409);
        }

        // Créer un nouvel étudiant
        $student = new User();
        $student->setEmail($data['email']);
        $student->setName($data['name']);
        $student->setRole('student');
        $student->setClass($data['class']);
        $student->setStatus($data['status'] ?? 'active');

        // Champs optionnels
        if (isset($data['phone'])) {
            $student->setPhone($data['phone']);
        }

        if (isset($data['dateOfBirth'])) {
            $student->setDateOfBirth(new \DateTime($data['dateOfBirth']));
        }

        // Hasher le mot de passe
        $hashedPassword = $this->passwordHasher->hashPassword($student, $data['password']);
        $student->setPassword($hashedPassword);

        // Valider l'entité
        $errors = $this->validator->validate($student);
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
        $this->entityManager->persist($student);
        $this->entityManager->flush();

        // Retourner les données de l'étudiant
        $studentData = $this->serializer->serialize($student, 'json', ['groups' => ['user:read']]);

        return new JsonResponse([
            'message' => 'Étudiant créé avec succès',
            'data' => json_decode($studentData, true)
        ], 201);
    }

    #[Route('/{id}', name: 'update', methods: ['PUT'], requirements: ['id' => '\d+'])]
    public function update(int $id, Request $request): JsonResponse
    {
        $student = $this->userRepository->findOneBy(['id' => $id, 'role' => 'student']);

        if (!$student) {
            return new JsonResponse(['error' => 'Étudiant non trouvé'], 404);
        }

        $data = json_decode($request->getContent(), true);

        // Mettre à jour les champs autorisés
        if (isset($data['name'])) {
            $student->setName($data['name']);
        }

        if (isset($data['email'])) {
            // Vérifier si l'email n'est pas déjà utilisé par un autre utilisateur
            $existingUser = $this->userRepository->findOneBy(['email' => $data['email']]);
            if ($existingUser && $existingUser->getId() !== $student->getId()) {
                return new JsonResponse([
                    'error' => 'Un utilisateur avec cet email existe déjà'
                ], 409);
            }
            $student->setEmail($data['email']);
        }

        if (isset($data['class'])) {
            $student->setClass($data['class']);
        }

        if (isset($data['phone'])) {
            $student->setPhone($data['phone']);
        }

        if (isset($data['dateOfBirth'])) {
            $student->setDateOfBirth(new \DateTime($data['dateOfBirth']));
        }

        if (isset($data['status'])) {
            $student->setStatus($data['status']);
        }

        // Mettre à jour le mot de passe si fourni
        if (isset($data['password']) && !empty($data['password'])) {
            $hashedPassword = $this->passwordHasher->hashPassword($student, $data['password']);
            $student->setPassword($hashedPassword);
        }

        $student->setUpdatedAt(new \DateTimeImmutable());

        // Valider l'entité
        $errors = $this->validator->validate($student);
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

        $studentData = $this->serializer->serialize($student, 'json', ['groups' => ['user:read']]);

        return new JsonResponse([
            'message' => 'Étudiant mis à jour avec succès',
            'data' => json_decode($studentData, true)
        ]);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function delete(int $id): JsonResponse
    {
        $student = $this->userRepository->findOneBy(['id' => $id, 'role' => 'student']);

        if (!$student) {
            return new JsonResponse(['error' => 'Étudiant non trouvé'], 404);
        }

        $this->entityManager->remove($student);
        $this->entityManager->flush();

        return new JsonResponse([
            'message' => 'Étudiant supprimé avec succès'
        ]);
    }

#[Route('/stats', name: 'stats', methods: ['GET'])]
public function stats(): JsonResponse
{
    try {
        // Étape 1
        $total = $this->userRepository->countByRole('student');
        $active = $this->userRepository->countActiveByRole('student');
        $inactive = $total - $active;

        $stats = [
            'total' => $total,
            'active' => $active,
            'inactive' => $inactive,
        ];

        // Étape 2
        $classStats = $this->entityManager->createQuery('
            SELECT u.class, COUNT(u.id) as count
            FROM App\Entity\User u
            WHERE u.role = :role AND u.class IS NOT NULL
            GROUP BY u.class
            ORDER BY count DESC
        ')
        ->setParameter('role', 'student')
        ->getResult();

        $stats['by_class'] = $classStats;

        // Étape 3 : commenter temporairement pour test
        /*
        $ageStats = $this->entityManager->createQuery('
            SELECT 
                CASE 
                    WHEN YEAR(CURRENT_DATE()) - YEAR(u.dateOfBirth) < 16 THEN \'Moins de 16 ans\'
                    WHEN YEAR(CURRENT_DATE()) - YEAR(u.dateOfBirth) BETWEEN 16 AND 17 THEN \'16-17 ans\'
                    WHEN YEAR(CURRENT_DATE()) - YEAR(u.dateOfBirth) BETWEEN 18 AND 19 THEN \'18-19 ans\'
                    ELSE \'Plus de 19 ans\'
                END as age_group,
                COUNT(u.id) as count
            FROM App\Entity\User u
            WHERE u.role = :role AND u.dateOfBirth IS NOT NULL
            GROUP BY age_group
            ORDER BY count DESC
        ')
        ->setParameter('role', 'student')
        ->getResult();

        $stats['by_age'] = $ageStats;
        */

        return new JsonResponse($stats);
    } catch (\Exception $e) {
        return new JsonResponse([
            'error' => 'Erreur lors de la récupération des statistiques',
            'details' => $e->getMessage(), // 🔥 Voir le vrai message ici
        ], 500);
    }
}




    #[Route('/classes', name: 'classes', methods: ['GET'])]
    public function classes(): JsonResponse
    {
        $classes = $this->entityManager->createQuery('
            SELECT DISTINCT u.class
            FROM App\Entity\User u
            WHERE u.role = :role AND u.class IS NOT NULL
            ORDER BY u.class ASC
        ')
        ->setParameter('role', 'student')
        ->getResult();

        $classList = array_map(function($item) {
            return $item['class'];
        }, $classes);

        return new JsonResponse($classList);
    }
}

