<?php

namespace App\DataFixtures;

use App\Entity\User;
use App\Entity\Subject;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class AppFixtures extends Fixture
{
    public function __construct(
        private UserPasswordHasherInterface $passwordHasher
    ) {}

    public function load(ObjectManager $manager): void
    {
        // Créer l'administrateur
        $admin = new User();
        $admin->setEmail('admin@school.com');
        $admin->setName('Administrateur');
        $admin->setRole('admin');
        $admin->setPhone('01 23 45 67 89');
        $admin->setStatus('active');
        $hashedPassword = $this->passwordHasher->hashPassword($admin, 'admin123');
        $admin->setPassword($hashedPassword);
        $manager->persist($admin);

        // Créer les enseignants
        $teachers = [
            [
                'email' => 'jean.martin@school.com',
                'name' => 'Prof. Jean Martin',
                'subject' => 'Mathématiques',
                'password' => 'teacher123',
                'phone' => '01 23 45 67 90',
                'status' => 'active'
            ],
            [
                'email' => 'marie.dubois@school.com',
                'name' => 'Prof. Marie Dubois',
                'subject' => 'Français',
                'password' => 'marie2024',
                'phone' => '01 23 45 67 91',
                'status' => 'active'
            ],
            [
                'email' => 'pierre.durand@school.com',
                'name' => 'Prof. Pierre Durand',
                'subject' => 'Sciences',
                'password' => 'pierre456',
                'phone' => '01 23 45 67 92',
                'status' => 'inactive'
            ]
        ];

        $teacherEntities = [];
        foreach ($teachers as $teacherData) {
            $teacher = new User();
            $teacher->setEmail($teacherData['email']);
            $teacher->setName($teacherData['name']);
            $teacher->setRole('teacher');
            $teacher->setSubject($teacherData['subject']);
            $teacher->setPhone($teacherData['phone']);
            $teacher->setStatus($teacherData['status']);
            $hashedPassword = $this->passwordHasher->hashPassword($teacher, $teacherData['password']);
            $teacher->setPassword($hashedPassword);
            $manager->persist($teacher);
            $teacherEntities[] = $teacher;
        }

        // Créer les étudiants
        $students = [
            [
                'email' => 'alice.dupont@student.com',
                'name' => 'Alice Dupont',
                'class' => 'Terminale S',
                'password' => 'alice2024',
                'phone' => '01 23 45 67 93',
                'dateOfBirth' => '2005-03-15',
                'status' => 'active'
            ],
            [
                'email' => 'bob.martin@student.com',
                'name' => 'Bob Martin',
                'class' => 'Première ES',
                'password' => 'bob123456',
                'phone' => '01 23 45 67 94',
                'dateOfBirth' => '2006-07-22',
                'status' => 'active'
            ],
            [
                'email' => 'claire.moreau@student.com',
                'name' => 'Claire Moreau',
                'class' => 'Seconde',
                'password' => 'claire789',
                'phone' => '01 23 45 67 95',
                'dateOfBirth' => '2007-11-08',
                'status' => 'inactive'
            ]
        ];

        foreach ($students as $studentData) {
            $student = new User();
            $student->setEmail($studentData['email']);
            $student->setName($studentData['name']);
            $student->setRole('student');
            $student->setClass($studentData['class']);
            $student->setPhone($studentData['phone']);
            $student->setDateOfBirth(new \DateTime($studentData['dateOfBirth']));
            $student->setStatus($studentData['status']);
            $hashedPassword = $this->passwordHasher->hashPassword($student, $studentData['password']);
            $student->setPassword($hashedPassword);
            $manager->persist($student);
        }

        // Créer les matières principales
        $mainSubjects = [
            [
                'name' => 'Mathématiques',
                'code' => 'MATH101',
                'description' => 'Mathématiques générales',
                'coefficient' => 7,
                'teacher' => $teacherEntities[0], // Jean Martin
                'class' => 'Terminale S',
                'studentCount' => 25,
                'schedule' => 'Lun-Mer-Ven 8h-10h'
            ],
            [
                'name' => 'Français',
                'code' => 'FR101',
                'description' => 'Français et littérature',
                'coefficient' => 4,
                'teacher' => $teacherEntities[1], // Marie Dubois
                'class' => 'Terminale L',
                'studentCount' => 22,
                'schedule' => 'Lun-Mer-Ven 14h-16h'
            ],
            [
                'name' => 'Sciences Physiques',
                'code' => 'PHYS101',
                'description' => 'Physique et chimie',
                'coefficient' => 6,
                'teacher' => $teacherEntities[2], // Pierre Durand
                'class' => 'Terminale S',
                'studentCount' => 23,
                'schedule' => 'Lun-Mer-Ven 10h-12h'
            ]
        ];

        $subjectEntities = [];
        foreach ($mainSubjects as $subjectData) {
            $subject = new Subject();
            $subject->setName($subjectData['name']);
            $subject->setCode($subjectData['code']);
            $subject->setDescription($subjectData['description']);
            $subject->setCoefficient($subjectData['coefficient']);
            $subject->setTeacher($subjectData['teacher']);
            $subject->setClass($subjectData['class']);
            $subject->setStudentCount($subjectData['studentCount']);
            $subject->setSchedule($subjectData['schedule']);
            $subject->setStatus('active');
            $manager->persist($subject);
            $subjectEntities[] = $subject;
        }

        // Créer les sous-matières
        $subSubjects = [
            [
                'name' => 'Algèbre',
                'code' => 'MATH101-ALG',
                'description' => 'Algèbre avancée',
                'coefficient' => 3,
                'parent' => $subjectEntities[0], // Mathématiques
                'teacher' => $teacherEntities[0],
                'class' => 'Première S',
                'studentCount' => 20,
                'schedule' => 'Mar-Jeu 10h-12h'
            ],
            [
                'name' => 'Géométrie',
                'code' => 'MATH101-GEO',
                'description' => 'Géométrie dans l\'espace',
                'coefficient' => 2,
                'parent' => $subjectEntities[0], // Mathématiques
                'teacher' => $teacherEntities[0],
                'class' => 'Première S',
                'studentCount' => 20,
                'schedule' => 'Ven 14h-16h'
            ],
            [
                'name' => 'Littérature',
                'code' => 'FR101-LIT',
                'description' => 'Littérature française',
                'coefficient' => 2,
                'parent' => $subjectEntities[1], // Français
                'teacher' => $teacherEntities[1],
                'class' => 'Première L',
                'studentCount' => 18,
                'schedule' => 'Mar-Jeu 8h-10h'
            ]
        ];

        foreach ($subSubjects as $subSubjectData) {
            $subSubject = new Subject();
            $subSubject->setName($subSubjectData['name']);
            $subSubject->setCode($subSubjectData['code']);
            $subSubject->setDescription($subSubjectData['description']);
            $subSubject->setCoefficient($subSubjectData['coefficient']);
            $subSubject->setParentSubject($subSubjectData['parent']);
            $subSubject->setTeacher($subSubjectData['teacher']);
            $subSubject->setClass($subSubjectData['class']);
            $subSubject->setStudentCount($subSubjectData['studentCount']);
            $subSubject->setSchedule($subSubjectData['schedule']);
            $subSubject->setStatus('active');
            $manager->persist($subSubject);
        }

        $manager->flush();
    }
}

