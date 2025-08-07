<?php

namespace App\Repository;

use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;
use Symfony\Component\Security\Core\Exception\UnsupportedUserException;
use Symfony\Component\Security\Core\User\PasswordAuthenticatedUserInterface;
use Symfony\Component\Security\Core\User\PasswordUpgraderInterface;

/**
 * @extends ServiceEntityRepository<User>
 */
class UserRepository extends ServiceEntityRepository implements PasswordUpgraderInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, User::class);
    }

    /**
     * Used to upgrade (rehash) the user's password automatically over time.
     */
    public function upgradePassword(PasswordAuthenticatedUserInterface $user, string $newHashedPassword): void
    {
        if (!$user instanceof User) {
            throw new UnsupportedUserException(sprintf('Instances of "%s" are not supported.', $user::class));
        }

        $user->setPassword($newHashedPassword);
        $this->getEntityManager()->persist($user);
        $this->getEntityManager()->flush();
    }

    /**
     * Find users by role
     */
    public function findByRole(string $role): array
    {
        return $this->createQueryBuilder('u')
            ->andWhere('u.role = :role')
            ->setParameter('role', $role)
            ->orderBy('u.name', 'ASC')
            ->getQuery()  
            ->getResult();
    }

    /**
     * Find active users by role
     */
    public function findActiveByRole(string $role): array
    {
        return $this->createQueryBuilder('u')
            ->andWhere('u.role = :role')
            ->andWhere('u.status = :status')
            ->setParameter('role', $role)
            ->setParameter('status', 'active')
            ->orderBy('u.name', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Count users by role
     */
    public function countByRole(string $role): int
    {
        return $this->createQueryBuilder('u')
            ->select('COUNT(u.id)')
            ->andWhere('u.role = :role')
            ->setParameter('role', $role)
            ->getQuery()
            ->getSingleScalarResult();
    }

    /**
     * Count active users by role
     */
    public function countActiveByRole(string $role): int
    {
        return $this->createQueryBuilder('u')
            ->select('COUNT(u.id)')
            ->andWhere('u.role = :role')
            ->andWhere('u.status = :status')
            ->setParameter('role', $role)
            ->setParameter('status', 'active')
            ->getQuery()
            ->getSingleScalarResult();
    }

    /**
     * Find teachers by subject
     */
    public function findTeachersBySubject(string $subject): array
    {
        return $this->createQueryBuilder('u')
            ->andWhere('u.role = :role')
            ->andWhere('u.subject = :subject')
            ->andWhere('u.status = :status')
            ->setParameter('role', 'teacher')
            ->setParameter('subject', $subject)
            ->setParameter('status', 'active')
            ->orderBy('u.name', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Find students by class
     */
    public function findStudentsByClass(string $class): array
    {
        return $this->createQueryBuilder('u')
            ->andWhere('u.role = :role')
            ->andWhere('u.class = :class')
            ->andWhere('u.status = :status')
            ->setParameter('role', 'student')
            ->setParameter('class', $class)
            ->setParameter('status', 'active')
            ->orderBy('u.name', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Get dashboard statistics
     */
    public function getDashboardStats(): array
    {
        $qb = $this->createQueryBuilder('u');
        
        return [
            'total_users' => $qb->select('COUNT(u.id)')->getQuery()->getSingleScalarResult(),
            'total_admins' => $this->countByRole('admin'),
            'total_teachers' => $this->countByRole('teacher'),
            'total_students' => $this->countByRole('student'),
            'active_teachers' => $this->countActiveByRole('teacher'),
            'active_students' => $this->countActiveByRole('student'),
        ];
    }


    // src/Repository/UserRepository.php
public function count(array $criteria = []): int
{
    $qb = $this->createQueryBuilder('u');
    $qb->select('COUNT(u.id)');
    
    foreach ($criteria as $field => $value) {
        $qb->andWhere("u.$field = :$field")
           ->setParameter($field, $value);
    }
    
    return (int) $qb->getQuery()->getSingleScalarResult();
}
}

