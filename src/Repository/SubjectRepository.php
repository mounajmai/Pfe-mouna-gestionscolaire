<?php

namespace App\Repository;

use App\Entity\Subject;
use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Subject>
 *
 * @method Subject|null find($id, $lockMode = null, $lockVersion = null)
 * @method Subject|null findOneBy(array $criteria, array $orderBy = null)
 * @method Subject[]    findAll()
 * @method Subject[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class SubjectRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Subject::class);
    }

    public function save(Subject $entity, bool $flush = false): void
    {
        $this->getEntityManager()->persist($entity);

        if ($flush) {
            $this->getEntityManager()->flush();
        }
    }

    public function remove(Subject $entity, bool $flush = false): void
    {
        $this->getEntityManager()->remove($entity);

        if ($flush) {
            $this->getEntityManager()->flush();
        }
    }

    /**
     * Find subjects with filters and pagination
     */
    public function findWithFilters(array $filters = [], int $page = 1, int $limit = 10): array
    {
        $qb = $this->createQueryBuilder('s')
            ->leftJoin('s.teacher', 't')
            ->leftJoin('s.parentSubject', 'p');

        // Filtres
        if (!empty($filters['search'])) {
            $qb->andWhere('s.name LIKE :search OR s.code LIKE :search OR s.description LIKE :search')
               ->setParameter('search', '%' . $filters['search'] . '%');
        }

        if (!empty($filters['status'])) {
            $qb->andWhere('s.status = :status')
               ->setParameter('status', $filters['status']);
        }

        if (!empty($filters['teacher'])) {
            $qb->andWhere('t.id = :teacher')
               ->setParameter('teacher', $filters['teacher']);
        }

        if (!empty($filters['class'])) {
            $qb->andWhere('s.class = :class')
               ->setParameter('class', $filters['class']);
        }

        if (isset($filters['isMainSubject'])) {
            if ($filters['isMainSubject']) {
                $qb->andWhere('s.parentSubject IS NULL');
            } else {
                $qb->andWhere('s.parentSubject IS NOT NULL');
            }
        }

        if (!empty($filters['parentSubject'])) {
            $qb->andWhere('p.id = :parentSubject')
               ->setParameter('parentSubject', $filters['parentSubject']);
        }

        // Tri
        $orderBy = $filters['orderBy'] ?? 'name';
        $orderDirection = $filters['orderDirection'] ?? 'ASC';
        $qb->orderBy('s.' . $orderBy, $orderDirection);

        // Pagination
        $offset = ($page - 1) * $limit;
        $qb->setFirstResult($offset)->setMaxResults($limit);

        $subjects = $qb->getQuery()->getResult();

        // Compter le total
        $countQb = clone $qb;
        $countQb->select('COUNT(s.id)')
                ->setFirstResult(0)
                ->setMaxResults(null);
        
        $total = $countQb->getQuery()->getSingleScalarResult();

        return [
            'data' => $subjects,
            'pagination' => [
                'page' => $page,
                'limit' => $limit,
                'total' => $total,
                'pages' => ceil($total / $limit)
            ]
        ];
    }

    /**
     * Find main subjects (no parent)
     */
    public function findMainSubjects(): array
    {
        return $this->createQueryBuilder('s')
            ->andWhere('s.parentSubject IS NULL')
            ->orderBy('s.name', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Find active main subjects
     */
    public function findActiveMainSubjects(): array
    {
        return $this->createQueryBuilder('s')
            ->andWhere('s.parentSubject IS NULL')
            ->andWhere('s.status = :status')
            ->setParameter('status', 'active')
            ->orderBy('s.name', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Find sub-subjects by parent
     */
    public function findSubSubjects(Subject $parentSubject): array
    {
        return $this->createQueryBuilder('s')
            ->andWhere('s.parentSubject = :parent')
            ->setParameter('parent', $parentSubject)
            ->orderBy('s.name', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Find subjects by teacher
     */
    public function findByTeacher(User $teacher): array
    {
        return $this->createQueryBuilder('s')
            ->andWhere('s.teacher = :teacher')
            ->setParameter('teacher', $teacher)
            ->orderBy('s.name', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Find subjects by status
     */
    public function findByStatus(string $status): array
    {
        return $this->createQueryBuilder('s')
            ->andWhere('s.status = :status')
            ->setParameter('status', $status)
            ->orderBy('s.name', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Search subjects by text
     */
   public function getSubjectStats(): array
{
    $qb = $this->createQueryBuilder('s');

    $totalSubjects = (clone $qb)
        ->select('COUNT(s.id)')
        ->getQuery()
        ->getSingleScalarResult();

    $mainSubjects = (clone $qb)
        ->select('COUNT(s.id)')
        ->where('s.parentSubject IS NULL')
        ->getQuery()
        ->getSingleScalarResult();

    $subSubjects = (clone $qb)
        ->select('COUNT(s.id)')
        ->where('s.parentSubject IS NOT NULL')
        ->getQuery()
        ->getSingleScalarResult();

    $subjectsByStatus = (clone $qb)
        ->select('s.status AS status, COUNT(s.id) AS count')
        ->groupBy('s.status')
        ->getQuery()
        ->getArrayResult();

    $assignedTeachers = (clone $qb)
        ->select('COUNT(DISTINCT s.teacher)')
        ->where('s.teacher IS NOT NULL')
        ->getQuery()
        ->getSingleScalarResult();

    $totalStudents = (clone $qb)
        ->select('SUM(s.studentCount)')
        ->getQuery()
        ->getSingleScalarResult();

    $subjectsThisMonth = (clone $qb)
        ->select('COUNT(s.id)')
        ->where('s.createdAt >= :startOfMonth')
        ->setParameter('startOfMonth', new \DateTimeImmutable('first day of this month'))
        ->getQuery()
        ->getSingleScalarResult();

    $averageCoefficient = (clone $qb)
        ->select('AVG(s.coefficient)')
        ->getQuery()
        ->getSingleScalarResult();

    // Suppose class is a string field, pas une relation :
    $subjectsByClass = (clone $qb)
        ->select('s.class AS className, COUNT(s.id) AS count')
        ->where('s.class IS NOT NULL')
        ->groupBy('s.class')
        ->getQuery()
        ->getArrayResult();

    return [
        'totalSubjects' => (int) $totalSubjects,
        'mainSubjects' => (int) $mainSubjects,
        'subSubjects' => (int) $subSubjects,
        'subjectsByStatus' => $subjectsByStatus,
        'assignedTeachers' => (int) $assignedTeachers,
        'totalStudents' => (int) ($totalStudents ?? 0),
        'subjectsThisMonth' => (int) $subjectsThisMonth,
        'averageCoefficient' => round((float) ($averageCoefficient ?? 0), 2),
        'subjectsByClass' => $subjectsByClass,
    ];
}



    /**
     * Find subjects with most students
     */
    public function findWithMostStudents(int $limit = 10): array
    {
        return $this->createQueryBuilder('s')
            ->orderBy('s.studentCount', 'DESC')
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult();
    }

    /**
     * Find subjects without teacher
     */
    public function findWithoutTeacher(): array
    {
        return $this->createQueryBuilder('s')
            ->where('s.teacher IS NULL')
            ->orderBy('s.name', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Find subjects by coefficient
     */
    public function findByCoefficient(int $coefficient): array
    {
        return $this->createQueryBuilder('s')
            ->where('s.coefficient = :coefficient')
            ->setParameter('coefficient', $coefficient)
            ->orderBy('s.name', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Check if code exists
     */
    public function codeExists(string $code, ?int $excludeId = null): bool
    {
        $qb = $this->createQueryBuilder('s')
            ->select('COUNT(s.id)')
            ->where('s.code = :code')
            ->setParameter('code', $code);

        if ($excludeId) {
            $qb->andWhere('s.id != :excludeId')
               ->setParameter('excludeId', $excludeId);
        }

        return $qb->getQuery()->getSingleScalarResult() > 0;
    }

    /**
     * Find recent subjects
     */
    public function findRecent(int $limit = 10): array
    {
        return $this->createQueryBuilder('s')
            ->orderBy('s.createdAt', 'DESC')
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult();
    }

    /**
     * Find subjects by class
     */
    public function findByClass(string $class): array
    {
        return $this->createQueryBuilder('s')
            ->where('s.class = :class')
            ->setParameter('class', $class)
            ->orderBy('s.name', 'ASC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Get all classes
     */
    public function getAllClasses(): array
    {
        $result = $this->createQueryBuilder('s')
            ->select('DISTINCT s.class')
            ->where('s.class IS NOT NULL')
            ->orderBy('s.class', 'ASC')
            ->getQuery()
            ->getResult();

        return array_column($result, 'class');
    }

    /**
     * Count subjects by teacher
     */
    public function countByTeacher(User $teacher): int
    {
        return $this->createQueryBuilder('s')
            ->select('COUNT(s.id)')
            ->where('s.teacher = :teacher')
            ->setParameter('teacher', $teacher)
            ->getQuery()
            ->getSingleScalarResult();
    }

    /**
     * Find subjects hierarchy (main subjects with their sub-subjects)
     */
    public function findHierarchy(): array
    {
        $mainSubjects = $this->findMainSubjects();
        $hierarchy = [];

        foreach ($mainSubjects as $mainSubject) {
            $subSubjects = $this->findSubSubjects($mainSubject);
            $hierarchy[] = [
                'subject' => $mainSubject,
                'subSubjects' => $subSubjects
            ];
        }

        return $hierarchy;
    }

    /**
     * Duplicate a subject
     */
    public function duplicateSubject(Subject $originalSubject, ?string $newName = null, ?string $newCode = null): Subject
    {
        $newSubject = new Subject();
        $newSubject->setName($newName ?? $originalSubject->getName() . ' (Copie)')
                   ->setCode($newCode ?? $originalSubject->getCode() . '_COPY')
                   ->setDescription($originalSubject->getDescription())
                   ->setCoefficient($originalSubject->getCoefficient())
                   ->setStatus('inactive') // Nouvelle matière inactive par défaut
                   ->setTeacher($originalSubject->getTeacher())
                   ->setClass($originalSubject->getClass())
                   ->setStudentCount(0) // Pas d'étudiants dans la copie
                   ->setSchedule($originalSubject->getSchedule())
                   ->setParentSubject($originalSubject->getParentSubject());

        $this->save($newSubject, true);
        
        return $newSubject;
    }

    /**
     * Advanced search with multiple criteria
     */
    public function advancedSearch(array $criteria): array
    {
        $qb = $this->createQueryBuilder('s')
            ->leftJoin('s.teacher', 't')
            ->leftJoin('s.parentSubject', 'p');

        if (!empty($criteria['name'])) {
            $qb->andWhere('s.name LIKE :name')
               ->setParameter('name', '%' . $criteria['name'] . '%');
        }

        if (!empty($criteria['code'])) {
            $qb->andWhere('s.code LIKE :code')
               ->setParameter('code', '%' . $criteria['code'] . '%');
        }

        if (!empty($criteria['description'])) {
            $qb->andWhere('s.description LIKE :description')
               ->setParameter('description', '%' . $criteria['description'] . '%');
        }

        if (!empty($criteria['status'])) {
            $qb->andWhere('s.status = :status')
               ->setParameter('status', $criteria['status']);
        }

        if (!empty($criteria['teacher'])) {
            $qb->andWhere('t.id = :teacher')
               ->setParameter('teacher', $criteria['teacher']);
        }

        if (!empty($criteria['class'])) {
            $qb->andWhere('s.class = :class')
               ->setParameter('class', $criteria['class']);
        }

        if (!empty($criteria['minCoefficient'])) {
            $qb->andWhere('s.coefficient >= :minCoefficient')
               ->setParameter('minCoefficient', $criteria['minCoefficient']);
        }

        if (!empty($criteria['maxCoefficient'])) {
            $qb->andWhere('s.coefficient <= :maxCoefficient')
               ->setParameter('maxCoefficient', $criteria['maxCoefficient']);
        }

        if (!empty($criteria['minStudents'])) {
            $qb->andWhere('s.studentCount >= :minStudents')
               ->setParameter('minStudents', $criteria['minStudents']);
        }

        if (!empty($criteria['maxStudents'])) {
            $qb->andWhere('s.studentCount <= :maxStudents')
               ->setParameter('maxStudents', $criteria['maxStudents']);
        }

        if (!empty($criteria['dateFrom'])) {
            $qb->andWhere('s.createdAt >= :dateFrom')
               ->setParameter('dateFrom', $criteria['dateFrom']);
        }

        if (!empty($criteria['dateTo'])) {
            $qb->andWhere('s.createdAt <= :dateTo')
               ->setParameter('dateTo', $criteria['dateTo']);
        }

        if (isset($criteria['hasTeacher'])) {
            if ($criteria['hasTeacher']) {
                $qb->andWhere('s.teacher IS NOT NULL');
            } else {
                $qb->andWhere('s.teacher IS NULL');
            }
        }

        if (isset($criteria['isMainSubject'])) {
            if ($criteria['isMainSubject']) {
                $qb->andWhere('s.parentSubject IS NULL');
            } else {
                $qb->andWhere('s.parentSubject IS NOT NULL');
            }
        }

        return $qb->orderBy('s.name', 'ASC')
                  ->getQuery()
                  ->getResult();
    }

    /**
     * Get subjects that need attention (no teacher, no students, etc.)
     */
    public function getSubjectsNeedingAttention(): array
    {
        return [
            'withoutTeacher' => $this->findWithoutTeacher(),
            'withoutStudents' => $this->createQueryBuilder('s')
                ->where('s.studentCount = 0 OR s.studentCount IS NULL')
                ->orderBy('s.name', 'ASC')
                ->getQuery()
                ->getResult(),
            'inactive' => $this->findByStatus('inactive'),
            'withoutSchedule' => $this->createQueryBuilder('s')
                ->where('s.schedule IS NULL OR s.schedule = :empty')
                ->setParameter('empty', '')
                ->orderBy('s.name', 'ASC')
                ->getQuery()
                ->getResult()
        ];

    }

    // src/Repository/SubjectRepository.php
public function count(array $criteria = []): int
{
    $qb = $this->createQueryBuilder('s');
    $qb->select('COUNT(s.id)');
    
    foreach ($criteria as $field => $value) {
        $qb->andWhere("s.$field = :$field")
           ->setParameter($field, $value);
    }
    
    return (int) $qb->getQuery()->getSingleScalarResult();
}
}


