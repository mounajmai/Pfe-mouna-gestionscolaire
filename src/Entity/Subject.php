<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use App\Repository\SubjectRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Serializer\Annotation\Groups;
use Symfony\Component\Validator\Constraints as Assert;
use ApiPlatform\Metadata\ApiFilter;
use ApiPlatform\Doctrine\Orm\Filter\SearchFilter;

#[ORM\Entity(repositoryClass: SubjectRepository::class)]
#[ApiResource(
    normalizationContext: ['groups' => ['subject:read']],
    denormalizationContext: ['groups' => ['subject:write']]
)]
#[ApiFilter(SearchFilter::class, properties: [
    'teacher.id' => 'exact',
])]
class Subject
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    #[Groups(['subject:read'])]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    #[Assert\NotBlank]
    #[Groups(['subject:read', 'subject:write'])]
    private ?string $name = null;

    #[ORM\Column(length: 50)]
    #[Assert\NotBlank]
    #[Groups(['subject:read', 'subject:write'])]
    private ?string $code = null;

    #[ORM\Column(type: 'text', nullable: true)]
    #[Groups(['subject:read', 'subject:write'])]
    private ?string $description = null;

    #[ORM\Column]
    #[Assert\Range(min: 1, max: 10)]
    #[Groups(['subject:read', 'subject:write'])]
    private ?int $coefficient = 1;

    #[ORM\Column(length: 50)]
    #[Assert\Choice(choices: ['active', 'inactive'])]
    #[Groups(['subject:read', 'subject:write'])]
    private ?string $status = 'active';

    #[ORM\ManyToOne(targetEntity: self::class, inversedBy: 'subSubjects')]
    #[Groups(['subject:read', 'subject:write'])]
    private ?self $parentSubject = null;

    #[ORM\OneToMany(mappedBy: 'parentSubject', targetEntity: self::class)]
    #[Groups(['subject:read'])]
    private Collection $subSubjects;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: true)]
    #[Groups(['subject:read', 'subject:write'])]
    private ?User $teacher = null;

    #[ORM\Column(length: 100, nullable: true)]
    #[Groups(['subject:read', 'subject:write'])]
    private ?string $class = null;

    #[ORM\Column(nullable: true)]
    #[Groups(['subject:read', 'subject:write'])]
    private ?int $studentCount = 0;

    #[ORM\Column(length: 255, nullable: true)]
    #[Groups(['subject:read', 'subject:write'])]
    private ?string $schedule = null;

    #[ORM\Column(type: 'datetime_immutable')]
    #[Groups(['subject:read'])]
    private ?\DateTimeImmutable $createdAt = null;

    #[ORM\Column(type: 'datetime_immutable')]
    #[Groups(['subject:read'])]
    private ?\DateTimeImmutable $updatedAt = null;

    #[ORM\OneToMany(mappedBy: 'subject', targetEntity: Quiz::class)]
    #[Groups(['subject:read'])]
    private Collection $quizzes;

    #[ORM\OneToMany(mappedBy: 'subject', targetEntity: PdfCourse::class)]
    #[Groups(['subject:read'])]
    private Collection $pdfCourses;

    public function __construct()
    {
        $this->subSubjects = new ArrayCollection();
        $this->quizzes = new ArrayCollection();
        $this->pdfCourses = new ArrayCollection();
        $this->createdAt = new \DateTimeImmutable();
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getName(): ?string
    {
        return $this->name;
    }

    public function setName(string $name): static
    {
        $this->name = $name;
        return $this;
    }

    public function getCode(): ?string
    {
        return $this->code;
    }

    public function setCode(string $code): static
    {
        $this->code = $code;
        return $this;
    }

    public function getDescription(): ?string
    {
        return $this->description;
    }

    public function setDescription(?string $description): static
    {
        $this->description = $description;
        return $this;
    }

    public function getCoefficient(): ?int
    {
        return $this->coefficient;
    }

    public function setCoefficient(int $coefficient): static
    {
        $this->coefficient = $coefficient;
        return $this;
    }

    public function getStatus(): ?string
    {
        return $this->status;
    }

    public function setStatus(string $status): static
    {
        $this->status = $status;
        return $this;
    }

    public function getParentSubject(): ?self
    {
        return $this->parentSubject;
    }

    public function setParentSubject(?self $parentSubject): static
    {
        $this->parentSubject = $parentSubject;
        return $this;
    }

    /**
     * @return Collection<int, self>
     */
    public function getSubSubjects(): Collection
    {
        return $this->subSubjects;
    }

    public function addSubSubject(self $subSubject): static
    {
        if (!$this->subSubjects->contains($subSubject)) {
            $this->subSubjects->add($subSubject);
            $subSubject->setParentSubject($this);
        }

        return $this;
    }

    public function removeSubSubject(self $subSubject): static
    {
        if ($this->subSubjects->removeElement($subSubject)) {
            // set the owning side to null (unless already changed)
            if ($subSubject->getParentSubject() === $this) {
                $subSubject->setParentSubject(null);
            }
        }

        return $this;
    }

    public function getTeacher(): ?User
    {
        return $this->teacher;
    }

    public function setTeacher(?User $teacher): static
    {
        $this->teacher = $teacher;
        return $this;
    }

    public function getClass(): ?string
    {
        return $this->class;
    }

    public function setClass(?string $class): static
    {
        $this->class = $class;
        return $this;
    }

    public function getStudentCount(): ?int
    {
        return $this->studentCount;
    }

    public function setStudentCount(?int $studentCount): static
    {
        $this->studentCount = $studentCount;
        return $this;
    }

    public function getSchedule(): ?string
    {
        return $this->schedule;
    }

    public function setSchedule(?string $schedule): static
    {
        $this->schedule = $schedule;
        return $this;
    }

    public function getCreatedAt(): ?\DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function setCreatedAt(\DateTimeImmutable $createdAt): static
    {
        $this->createdAt = $createdAt;
        return $this;
    }

    public function getUpdatedAt(): ?\DateTimeImmutable
    {
        return $this->updatedAt;
    }

    public function setUpdatedAt(\DateTimeImmutable $updatedAt): static
    {
        $this->updatedAt = $updatedAt;
        return $this;
    }

    /**
     * @return Collection<int, Quiz>
     */
    public function getQuizzes(): Collection
    {
        return $this->quizzes;
    }

    public function addQuiz(Quiz $quiz): static
    {
        if (!$this->quizzes->contains($quiz)) {
            $this->quizzes->add($quiz);
            $quiz->setSubject($this);
        }

        return $this;
    }

    public function removeQuiz(Quiz $quiz): static
    {
        if ($this->quizzes->removeElement($quiz)) {
            // set the owning side to null (unless already changed)
            if ($quiz->getSubject() === $this) {
                $quiz->setSubject(null);
            }
        }

        return $this;
    }

    /**
     * @return Collection<int, PdfCourse>
     */
    public function getPdfCourses(): Collection
    {
        return $this->pdfCourses;
    }

    public function addPdfCourse(PdfCourse $pdfCourse): static
    {
        if (!$this->pdfCourses->contains($pdfCourse)) {
            $this->pdfCourses->add($pdfCourse);
            $pdfCourse->setSubject($this);
        }

        return $this;
    }

    public function removePdfCourse(PdfCourse $pdfCourse): static
    {
        if ($this->pdfCourses->removeElement($pdfCourse)) {
            // set the owning side to null (unless already changed)
            if ($pdfCourse->getSubject() === $this) {
                $pdfCourse->setSubject(null);
            }
        }

        return $this;
    }

    public function isMainSubject(): bool
    {
        return $this->parentSubject === null;
    }

    public function hasSubSubjects(): bool
    {
        return !$this->subSubjects->isEmpty();
    }
}