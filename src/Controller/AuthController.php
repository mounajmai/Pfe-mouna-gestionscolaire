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

#[Route('/api', name: 'api_')]
class AuthController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $entityManager,
        private UserPasswordHasherInterface $passwordHasher,
        private ValidatorInterface $validator,
        private SerializerInterface $serializer,
        private UserRepository $userRepository
    ) {}

    #[Route('/login_check', name: 'login_check', methods: ['POST'])]
    public function login(): JsonResponse
    {
        // Cette méthode ne sera jamais appelée car elle est gérée par le système de sécurité
        // Elle sert juste à définir la route pour la documentation
        return new JsonResponse(['message' => 'Login endpoint']);
    }

    #[Route('/register', name: 'register', methods: ['POST'])]
    public function register(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        // Validation des données requises
        if (!isset($data['email']) || !isset($data['password']) || !isset($data['name'])) {
            return new JsonResponse([
                'error' => 'Email, password et name sont requis'
            ], 400);
        }

        // Vérifier si l'utilisateur existe déjà
        $existingUser = $this->userRepository->findOneBy(['email' => $data['email']]);
        if ($existingUser) {
            return new JsonResponse([
                'error' => 'Un utilisateur avec cet email existe déjà'
            ], 409);
        }

        // Créer un nouvel utilisateur
        $user = new User();
        $user->setEmail($data['email']);
        $user->setName($data['name']);
        $user->setRole($data['role'] ?? 'student'); // Par défaut étudiant
        
        // Champs optionnels
        if (isset($data['phone'])) {
            $user->setPhone($data['phone']);
        }
        
        if (isset($data['class']) && $user->getRole() === 'student') {
            $user->setClass($data['class']);
        }
        
        if (isset($data['subject']) && $user->getRole() === 'teacher') {
            $user->setSubject($data['subject']);
        }
        
        if (isset($data['dateOfBirth'])) {
            $user->setDateOfBirth(new \DateTime($data['dateOfBirth']));
        }

        // Hasher le mot de passe
        $hashedPassword = $this->passwordHasher->hashPassword($user, $data['password']);
        $user->setPassword($hashedPassword);

        // Valider l'entité
        $errors = $this->validator->validate($user);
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
        $this->entityManager->persist($user);
        $this->entityManager->flush();

        // Retourner les données de l'utilisateur (sans le mot de passe)
        $userData = $this->serializer->serialize($user, 'json', ['groups' => ['user:read']]);
        
        return new JsonResponse([
            'message' => 'Utilisateur créé avec succès',
            'user' => json_decode($userData, true)
        ], 201);
    }

    #[Route('/me', name: 'me', methods: ['GET'])]
    public function me(): JsonResponse
    {
        $user = $this->getUser();
        
        if (!$user) {
            return new JsonResponse(['error' => 'Non authentifié'], 401);
        }

        $userData = $this->serializer->serialize($user, 'json', ['groups' => ['user:read']]);
        
        return new JsonResponse(json_decode($userData, true));
    }

    #[Route('/profile', name: 'update_profile', methods: ['PUT'])]
    public function updateProfile(Request $request): JsonResponse
    {
        $user = $this->getUser();
        
        if (!$user) {
            return new JsonResponse(['error' => 'Non authentifié'], 401);
        }

        $data = json_decode($request->getContent(), true);

        // Mettre à jour les champs autorisés
        if (isset($data['name'])) {
            $user->setName($data['name']);
        }
        
        if (isset($data['phone'])) {
            $user->setPhone($data['phone']);
        }

        // Champs spécifiques selon le rôle
        if ($user->getRole() === 'student' && isset($data['class'])) {
            $user->setClass($data['class']);
        }
        
        if ($user->getRole() === 'teacher' && isset($data['subject'])) {
            $user->setSubject($data['subject']);
        }
        
        if (isset($data['dateOfBirth'])) {
            $user->setDateOfBirth(new \DateTime($data['dateOfBirth']));
        }

        $user->setUpdatedAt(new \DateTimeImmutable());

        // Valider l'entité
        $errors = $this->validator->validate($user);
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

        $userData = $this->serializer->serialize($user, 'json', ['groups' => ['user:read']]);
        
        return new JsonResponse([
            'message' => 'Profil mis à jour avec succès',
            'user' => json_decode($userData, true)
        ]);
    }

    #[Route('/change-password', name: 'change_password', methods: ['PUT'])]
    public function changePassword(Request $request): JsonResponse
    {
        $user = $this->getUser();
        
        if (!$user) {
            return new JsonResponse(['error' => 'Non authentifié'], 401);
        }

        $data = json_decode($request->getContent(), true);

        if (!isset($data['currentPassword']) || !isset($data['newPassword'])) {
            return new JsonResponse([
                'error' => 'Mot de passe actuel et nouveau mot de passe requis'
            ], 400);
        }

        // Vérifier le mot de passe actuel
        if (!$this->passwordHasher->isPasswordValid($user, $data['currentPassword'])) {
            return new JsonResponse([
                'error' => 'Mot de passe actuel incorrect'
            ], 400);
        }

        // Valider le nouveau mot de passe
        if (strlen($data['newPassword']) < 6) {
            return new JsonResponse([
                'error' => 'Le nouveau mot de passe doit contenir au moins 6 caractères'
            ], 400);
        }

        // Hasher et sauvegarder le nouveau mot de passe
        $hashedPassword = $this->passwordHasher->hashPassword($user, $data['newPassword']);
        $user->setPassword($hashedPassword);
        $user->setUpdatedAt(new \DateTimeImmutable());

        $this->entityManager->flush();

        return new JsonResponse([
            'message' => 'Mot de passe changé avec succès'
        ]);
    }
}

