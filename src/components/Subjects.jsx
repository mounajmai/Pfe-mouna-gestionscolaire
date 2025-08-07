import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { 
  Trash2, Edit, Plus, Search, ChevronDown, ChevronRight, ChevronLeft, 
  X, BookOpen, BookMarked, BookKey, BookA, BookDashed, Layers, Library, 
  NotebookText, FileQuestion, User2, Circle, Calendar, Pencil, UploadCloud, FileText
} from 'lucide-react';
import { Skeleton } from './ui/skeleton';

// Composant séparé pour la création de quiz
const QuizDialog = ({ 
  isOpen, 
  onOpenChange, 
  subject, 
  onSubmit,
  onClose
}) => {
  const [quizCreationMode, setQuizCreationMode] = useState('mcq');
  const [questions, setQuestions] = useState([{ text: '', options: ['', '', '', ''], correctOption: 0, score: 1 }]);
  const [pdfFile, setPdfFile] = useState(null);
  const [quizTitle, setQuizTitle] = useState('');

  const handleQuizSubmit = (e) => {
    e.preventDefault();
    onSubmit(quizCreationMode, quizTitle, questions, pdfFile);
  };

  const addQuestion = () => {
    setQuestions([...questions, { text: '', options: ['', '', '', ''], correctOption: 0, score: 1 }]);
  };

  const removeQuestion = (index) => {
    if (questions.length <= 1) return;
    const newQuestions = [...questions];
    newQuestions.splice(index, 1);
    setQuestions(newQuestions);
  };

  const handleQuestionChange = (index, text) => {
    const newQuestions = [...questions];
    newQuestions[index].text = text;
    setQuestions(newQuestions);
  };

  const handleOptionChange = (questionIndex, optionIndex, value) => {
    const newQuestions = [...questions];
    newQuestions[questionIndex].options[optionIndex] = value;
    setQuestions(newQuestions);
  };

  const handleCorrectOptionChange = (questionIndex, correctIndex) => {
    const newQuestions = [...questions];
    newQuestions[questionIndex].correctOption = correctIndex;
    setQuestions(newQuestions);
  };

  const handleScoreChange = (questionIndex, score) => {
    const newQuestions = [...questions];
    newQuestions[questionIndex].score = parseInt(score) || 1;
    setQuestions(newQuestions);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPdfFile(e.target.files[0]);
    }
  };

  const resetForm = () => {
    setQuizTitle('');
    setQuestions([{ text: '', options: ['', '', '', ''], correctOption: 0, score: 1 }]);
    setPdfFile(null);
    setQuizCreationMode('mcq');
  };

  return (
    <Dialog 
      open={isOpen} 
      onOpenChange={(open) => {
        if (!open) {
          resetForm();
          onClose();
        }
        onOpenChange(open);
      }}
    >
      <DialogContent className="sm:max-w-3xl rounded-2xl border-0 bg-gradient-to-b from-indigo-50 to-white shadow-xl">
        <DialogHeader className="space-y-2">
          <div className="bg-indigo-100/80 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto">
            <FileQuestion className="h-6 w-6 text-indigo-600" />
          </div>
          <DialogTitle className="text-center text-xl font-bold text-indigo-800">
            {quizCreationMode === 'mcq' 
              ? `Créer un Quiz pour ${subject?.name}` 
              : `Télécharger un Cours PDF pour ${subject?.name}`}
          </DialogTitle>
          <DialogDescription className="text-center text-indigo-600/90">
            {quizCreationMode === 'mcq' 
              ? 'Créez un quiz à choix multiple' 
              : 'Téléchargez votre cours au format PDF'}
          </DialogDescription>
        </DialogHeader>
        
        <Tabs 
          value={quizCreationMode} 
          onValueChange={setQuizCreationMode}
          className="mt-4"
        >
          <TabsList className="grid w-full grid-cols-2 bg-indigo-100">
            <TabsTrigger value="mcq" className="data-[state=active]:bg-indigo-500 data-[state=active]:text-white">
              Quiz à Choix Multiple
            </TabsTrigger>
            <TabsTrigger value="pdf" className="data-[state=active]:bg-indigo-500 data-[state=active]:text-white">
              Cours PDF
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="mcq" className="pt-4">
            <form id="quiz-form" onSubmit={handleQuizSubmit}>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-indigo-700 font-medium">
                    <BookKey className="h-4 w-4" />
                    Titre du Quiz
                  </Label>
                  <Input
                    value={quizTitle}
                    onChange={(e) => setQuizTitle(e.target.value)}
                    placeholder="Entrez le titre du quiz"
                    required
                    className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-indigo-700 font-medium">
                    <BookKey className="h-4 w-4" />
                    Questions
                  </Label>
                  <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                    {questions.map((question, qIndex) => (
                      <div key={qIndex} className="border border-indigo-200 rounded-lg p-4 bg-indigo-50/50">
                        <div className="grid grid-cols-12 gap-3 items-start mb-3">
                          <div className="col-span-1 flex justify-center items-start pt-3">
                            <Badge variant="default" className="h-6 w-6 flex items-center justify-center bg-indigo-100 text-indigo-700">
                              {qIndex + 1}
                            </Badge>
                          </div>
                          <div className="col-span-11 space-y-3">
                            <Textarea
                              placeholder="Entrez la question"
                              value={question.text}
                              onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
                              required
                              rows={2}
                              className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                            />
                            
                            <div className="space-y-2">
                              <Label className="text-sm text-indigo-700 font-medium">Options:</Label>
                              {question.options.map((option, oIndex) => (
                                <div key={oIndex} className="flex items-center gap-3">
                                  <RadioGroup 
                                    className="flex items-center"
                                    onClick={() => handleCorrectOptionChange(qIndex, oIndex)}
                                  >
                                    <RadioGroupItem 
                                      value={oIndex.toString()} 
                                      checked={question.correctOption === oIndex}
                                      className="h-5 w-5 text-indigo-600"
                                    />
                                  </RadioGroup>
                                  <Input
                                    placeholder={`Option ${oIndex + 1}`}
                                    value={option}
                                    onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                                    required
                                    className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                                  />
                                </div>
                              ))}
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <Label className="text-sm text-indigo-700 font-medium">Score:</Label>
                              <Input
                                type="number"
                                min="1"
                                max="10"
                                value={question.score}
                                onChange={(e) => handleScoreChange(qIndex, e.target.value)}
                                className="w-20 border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                                required
                              />
                              <span className="text-sm text-gray-500">points</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeQuestion(qIndex)}
                                disabled={questions.length <= 1}
                                className="ml-auto text-rose-500 hover:text-rose-700"
                              >
                                <X className="h-4 w-4" /> Supprimer
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={addQuestion}
                  className="mt-2 bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter une question
                </Button>
              </div>
            </form>
          </TabsContent>
          
          <TabsContent value="pdf" className="pt-4">
            <form id="pdf-form" onSubmit={handleQuizSubmit}>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-indigo-700 font-medium">
                    <BookKey className="h-4 w-4" />
                    Titre du Cours
                  </Label>
                  <Input
                    value={quizTitle}
                    onChange={(e) => setQuizTitle(e.target.value)}
                    placeholder="Entrez le titre du cours"
                    required
                    className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-indigo-700 font-medium">
                    <BookKey className="h-4 w-4" />
                    Fichier PDF
                  </Label>
                  <div className="border border-indigo-200 rounded-lg p-6 bg-indigo-50/50 flex flex-col items-center justify-center">
                    <div className="text-center mb-4">
                      <FileText className="h-12 w-12 text-indigo-400 mx-auto mb-3" />
                      <p className="text-indigo-700 font-medium">
                        Téléchargez votre fichier PDF
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Formats acceptés: .pdf (Max: 20MB)
                      </p>
                    </div>
                    
                    <div className="relative mt-4 w-full max-w-md">
                      <Input 
                        id="pdf-upload"
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                      <Label
                        htmlFor="pdf-upload"
                        className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-indigo-300 rounded-lg cursor-pointer bg-white hover:bg-indigo-50 transition-colors"
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <UploadCloud className="h-10 w-10 text-indigo-400 mb-3" />
                          <p className="text-sm text-indigo-700 font-medium">
                            {pdfFile ? pdfFile.name : 'Cliquez pour télécharger'}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Glissez-déposez votre fichier PDF ici
                          </p>
                        </div>
                      </Label>
                      
                      {pdfFile && (
                        <div className="mt-3 flex items-center justify-center gap-2">
                          <FileText className="h-5 w-5 text-indigo-600" />
                          <span className="text-sm text-indigo-700 truncate max-w-xs">{pdfFile.name}</span>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setPdfFile(null)}
                            className="text-rose-500 hover:text-rose-700"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </TabsContent>
        </Tabs>
        
        <DialogFooter>
          <Button 
            type="submit"
            form={quizCreationMode === 'mcq' ? "quiz-form" : "pdf-form"}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-md w-full py-2 text-base"
          >
            {quizCreationMode === 'mcq' ? 'Créer le Quiz' : 'Télécharger le Cours'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const Subjects = () => {
  const { 
    getSubjects, 
    createSubject, 
    updateSubject, 
    deleteSubject, 
    getSubjectStats, 
    getTeachers, 
    token // Récupérer le token d'authentification
  } = useAuth();
  
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [teacherFilter, setTeacherFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [expandedSubjects, setExpandedSubjects] = useState(new Set());
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  
  // Quiz creation states
  const [isQuizDialogOpen, setIsQuizDialogOpen] = useState(false);
  const [currentSubject, setCurrentSubject] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    coefficient: 1,
    teacherId: 'none',
    class: '',
    studentCount: 0,
    schedule: '',
    parentSubjectId: 'none',
    status: 'active'
  });

  const loadSubjects = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: 10,
        ...(searchTerm && { search: searchTerm }),
        ...(statusFilter && statusFilter !== 'all' && { status: statusFilter }),
        ...(teacherFilter && teacherFilter !== 'all' && { teacher: teacherFilter }),
      };
      
      const response = await getSubjects(params);
      setSubjects(response['hydra:member'] || []);
      setTotalPages(response.pagination?.pages || 1);
    } catch (err) {
      setError('Erreur lors du chargement des matières: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadTeachers = async () => {
    try {
      const response = await getTeachers({ status: 'active', limit: 100 });
      setTeachers(response.data || []);
    } catch (err) {
      console.error('Erreur lors du chargement des enseignants:', err);
    }
  };

  const loadStats = async () => {
    try {
      const statsData = await getSubjectStats();
      setStats(statsData);
    } catch (err) {
      console.error('Erreur lors du chargement des statistiques:', err);
    }
  };

  useEffect(() => {
    loadSubjects();
    loadTeachers();
    loadStats();
  }, [currentPage, searchTerm, statusFilter, teacherFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        coefficient: parseInt(formData.coefficient),
        studentCount: parseInt(formData.studentCount),
        parentSubjectId: formData.parentSubjectId === 'none' ? null : formData.parentSubjectId,
        teacherId: formData.teacherId === 'none' ? null : formData.teacherId,
      };

      if (editingSubject) {
        await updateSubject(editingSubject.id, submitData);
      } else {
        await createSubject(submitData);
      }

      setIsDialogOpen(false);
      setEditingSubject(null);
      resetForm();
      loadSubjects();
      loadStats();
    } catch (err) {
      setError('Erreur lors de la sauvegarde: ' + err.message);
    }
  };

  const handleEdit = (subject) => {
    setEditingSubject(subject);
    setFormData({
      name: subject.name || '',
      code: subject.code || '',
      description: subject.description || '',
      coefficient: subject.coefficient || 1,
      teacherId: subject.teacher?.id?.toString() || 'none',
      class: subject.class || '',
      studentCount: subject.studentCount || 0,
      schedule: subject.schedule || '',
      parentSubjectId: subject.parentSubject?.id?.toString() || 'none',
      status: subject.status || 'active'
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id) => {
    setIsDeleting(true);
    try {
      await deleteSubject(id);
      loadSubjects();
      loadStats();
    } catch (err) {
      setError('Erreur lors de la suppression: ' + err.message);
    } finally {
      setIsDeleting(false);
      setDeleteConfirmId(null);
    }
  };

  // Quiz creation functions
  const handleAddQuiz = (subject) => {
    setCurrentSubject(subject);
    setIsQuizDialogOpen(true);
  };

  const handleQuizSubmit = async (mode, title, questions, pdfFile) => {
    try {
      if (mode === 'mcq') {
        // Préparer les données pour l'API
        const quizData = {
          title,
          questions: questions.map(q => ({
            text: q.text,
            score: q.score,
            options: q.options,
            correctOption: q.correctOption
          }))
        };

        // Envoyer à l'API
        const response = await fetch(`/api/quiz/create/${currentSubject.id}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(quizData)
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Erreur création quiz');
        }
        
        alert(`Quiz "${title}" créé avec succès pour ${currentSubject.name} !`);
      } else {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('pdfFile', pdfFile);
        
        const response = await fetch(`/api/pdf-course/upload/${currentSubject.id}`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          },
          body: formData
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Erreur upload PDF');
        }
        
        alert(`Cours "${title}" téléchargé avec succès pour ${currentSubject.name} !`);
      }
      
      // Fermer le dialogue
      setIsQuizDialogOpen(false);
      // Recharger les données si nécessaire
      loadSubjects();
      loadStats();
      
    } catch (err) {
      setError('Erreur lors de la création: ' + err.message);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      code: '',
      description: '',
      coefficient: 1,
      teacherId: 'none',
      class: '',
      studentCount: 0,
      schedule: '',
      parentSubjectId: 'none',
      status: 'active'
    });
    setEditingSubject(null);
  };

  const toggleExpanded = (subjectId) => {
    const newExpanded = new Set(expandedSubjects);
    if (newExpanded.has(subjectId)) {
      newExpanded.delete(subjectId);
    } else {
      newExpanded.add(subjectId);
    }
    setExpandedSubjects(newExpanded);
  };

  const getMainSubjects = () => {
    return subjects.filter(subject => !subject.parentSubject);
  };

  const getSubSubjects = (parentId) => {
    return subjects.filter(subject => subject.parentSubject?.id === parentId);
  };

  const renderSubjectRow = (subject, isSubSubject = false) => {
    const subSubjects = getSubSubjects(subject.id);
    const hasSubSubjects = subSubjects.length > 0;
    const isExpanded = expandedSubjects.has(subject.id);

    return (
      <React.Fragment key={subject.id}>
        <TableRow className={`hover:bg-indigo-50/50 transition-colors ${isSubSubject ? 'bg-indigo-50/30' : ''}`}>
          <TableCell>
            <div className={`flex items-center ${isSubSubject ? 'pl-8' : ''}`}>
              {hasSubSubjects && !isSubSubject && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleExpanded(subject.id)}
                  className="mr-2 p-0 h-6 w-6 text-indigo-600"
                >
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </Button>
              )}
              <div>
                <div className="font-medium text-gray-900">{subject.name}</div>
                <div className="text-sm text-gray-500">{subject.code}</div>
              </div>
            </div>
          </TableCell>
          <TableCell className="max-w-[200px] truncate">{subject.description}</TableCell>
          <TableCell className="text-center">{subject.coefficient}</TableCell>
          <TableCell>{subject.class}</TableCell>
          <TableCell className="text-center">{subject.studentCount}</TableCell>
          <TableCell>
            <Badge 
              className={subject.status === 'active' 
                ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" 
                : "bg-amber-100 text-amber-800 hover:bg-amber-200"
              }
            >
              <div className="flex items-center gap-1.5">
                <Circle className="h-2 w-2" />
                {subject.status === 'active' ? 'Actif' : 'Inactif'}
              </div>
            </Badge>
          </TableCell>
          <TableCell>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleAddQuiz(subject)}
                title="Ajouter un quiz ou cours"
                className="text-emerald-600 border-emerald-200 hover:bg-emerald-100"
              >
                <FileQuestion className="h-4 w-4" />
              </Button>
              
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleEdit(subject)}
                title="Modifier"
                className="text-indigo-600 border-indigo-200 hover:bg-indigo-100"
              >
                <Edit className="h-4 w-4" />
              </Button>
              
              <Dialog 
                open={deleteConfirmId === subject.id} 
                onOpenChange={(open) => setDeleteConfirmId(open ? subject.id : null)}
              >
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="text-rose-600 border-rose-200 hover:bg-rose-100"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] rounded-2xl border-0 bg-gradient-to-b from-indigo-50 to-white shadow-xl">
                  <DialogHeader>
                    <DialogTitle className="text-lg font-bold text-indigo-800">Confirmer la suppression</DialogTitle>
                    <DialogDescription className="text-indigo-600/90">
                      Êtes-vous sûr de vouloir supprimer {subject.name} ? Cette action est irréversible.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button 
                      variant="outline"
                      onClick={() => setDeleteConfirmId(null)}
                      className="border-indigo-300 text-indigo-700 hover:bg-indigo-50"
                    >
                      Annuler
                    </Button>
                    <Button 
                      variant="destructive"
                      onClick={() => handleDelete(subject.id)}
                      disabled={isDeleting}
                      className="bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700"
                    >
                      {isDeleting ? "Suppression..." : "Confirmer la suppression"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </TableCell>
        </TableRow>
        {hasSubSubjects && isExpanded && subSubjects.map(subSubject => 
          renderSubjectRow(subSubject, true)
        )}
      </React.Fragment>
    );
  };

  if (loading && subjects.length === 0) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="border-transparent bg-gradient-to-br from-blue-50 to-indigo-50 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-8 w-24 rounded-md" />
                  <Skeleton className="h-10 w-10 rounded-full" />
                </div>
                <Skeleton className="h-6 w-16 mt-3 rounded-md" />
              </CardContent>
            </Card>
          ))}
        </div>
        
        <Card className="border-0 shadow-lg rounded-xl overflow-hidden">
          <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-indigo-500/10 px-6 py-5">
            <div className="space-y-2">
              <Skeleton className="h-6 w-48 rounded-md" />
              <Skeleton className="h-4 w-64 rounded-md" />
            </div>
            <Skeleton className="h-10 w-44 rounded-md" />
          </CardHeader>
          
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Skeleton className="absolute left-3 top-3 h-4 w-4 rounded-full" />
                <Skeleton className="h-10 w-full pl-10 rounded-md" />
              </div>
              <Skeleton className="h-10 w-44 rounded-md" />
              <Skeleton className="h-10 w-44 rounded-md" />
            </div>
            
            <div className="rounded-md border border-gray-200">
              <Table>
                <TableHeader className="bg-indigo-50">
                  <TableRow>
                    {[...Array(7)].map((_, i) => (
                      <TableHead key={i}>
                        <Skeleton className="h-4 w-24 rounded-md" />
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...Array(5)].map((_, i) => (
                    <TableRow key={i} className="hover:bg-gray-50">
                      {[...Array(7)].map((_, j) => (
                        <TableCell key={j}>
                          <Skeleton className="h-4 w-32 rounded-md" />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-transparent bg-gradient-to-br from-indigo-50 to-blue-50 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-indigo-700">Total Matières</div>
              <div className="p-3 rounded-full bg-indigo-100 text-indigo-600">
                <BookOpen className="h-5 w-5" />
              </div>
            </div>
            <div className="text-3xl font-bold mt-2 text-indigo-800">{stats.total || 0}</div>
          </CardContent>
        </Card>
        
        <Card className="border-transparent bg-gradient-to-br from-emerald-50 to-green-50 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-emerald-700">Matières Principales</div>
              <div className="p-3 rounded-full bg-emerald-100 text-emerald-600">
                <BookMarked className="h-5 w-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-emerald-700 mt-2">{stats.main || 0}</div>
          </CardContent>
        </Card>
        
        <Card className="border-transparent bg-gradient-to-br from-amber-50 to-orange-50 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-amber-700">Sous-matières</div>
              <div className="p-3 rounded-full bg-amber-100 text-amber-600">
                <BookKey className="h-5 w-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-amber-700 mt-2">{stats.sub || 0}</div>
          </CardContent>
        </Card>
        
        <Card className="border-transparent bg-gradient-to-br from-purple-50 to-violet-50 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-purple-700">Ressources</div>
              <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                <FileQuestion className="h-5 w-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-purple-700 mt-2">{stats.quizzes || 0}</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Card */}
      <Card className="border-0 bg-gradient-to-br from-indigo-50 to-white shadow-lg rounded-xl overflow-hidden">
        <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-indigo-500/10 px-6 py-5">
          <div className="space-y-1">
            <CardTitle className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
              <BookA className="h-6 w-6" />
              Gestion des Matières
            </CardTitle>
            <CardDescription className="text-indigo-500/90 font-medium">
              Gérez les matières et sous-matières de l'établissement
            </CardDescription>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-md transition-all hover:scale-[1.03]">
                <Plus className="mr-2 h-4 w-4" />
                <span className="font-semibold">Ajouter une matière</span>
              </Button>
            </DialogTrigger>
            
            <DialogContent className="sm:max-w-[600px] rounded-2xl border-0 bg-gradient-to-b from-indigo-50 to-white shadow-xl">
              <DialogHeader className="space-y-2">
                <div className="bg-indigo-100/80 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto">
                  {editingSubject ? 
                    <Pencil className="h-6 w-6 text-indigo-600" /> : 
                    <BookDashed className="h-6 w-6 text-indigo-600" />
                  }
                </div>
                <DialogTitle className="text-center text-xl font-bold text-indigo-800">
                  {editingSubject ? 'Modifier la matière' : 'Nouvelle matière'}
                </DialogTitle>
                <DialogDescription className="text-center text-indigo-600/90">
                  {editingSubject 
                    ? 'Modifiez les informations ci-dessous' 
                    : 'Ajoutez une nouvelle matière à votre établissement'
                  }
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-4 px-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name Field */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <BookOpen className="h-4 w-4" /> 
                      <span>Nom</span>
                      <span className="text-rose-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                      required
                    />
                  </div>
                  
                  {/* Code Field */}
                  <div className="space-y-2">
                    <Label htmlFor="code" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <Library className="h-4 w-4" /> 
                      <span>Code</span>
                      <span className="text-rose-500">*</span>
                    </Label>
                    <Input
                      id="code"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                      required
                      placeholder="ex: MATH101"
                    />
                  </div>
                  
                  {/* Description Field */}
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="description" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <NotebookText className="h-4 w-4" /> 
                      Description
                    </Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                      rows={3}
                    />
                  </div>
                  
                  {/* Coefficient Field */}
                  <div className="space-y-2">
                    <Label htmlFor="coefficient" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <Layers className="h-4 w-4" /> 
                      <span>Coefficient</span>
                      <span className="text-rose-500">*</span>
                    </Label>
                    <Input
                      id="coefficient"
                      type="number"
                      min="1"
                      max="10"
                      value={formData.coefficient}
                      onChange={(e) => setFormData({ ...formData, coefficient: e.target.value })}
                      className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                      required
                    />
                  </div>
                  
                  {/* Teacher Field */}
                  <div className="space-y-2">
                    <Label htmlFor="teacher" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <User2 className="h-4 w-4" /> 
                      Enseignant
                    </Label>
                    <Select 
                      value={formData.teacherId} 
                      onValueChange={(value) => setFormData({ ...formData, teacherId: value })}
                    >
                      <SelectTrigger className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300">
                        <SelectValue placeholder="Sélectionner un enseignant" />
                      </SelectTrigger>
                      <SelectContent className="border-0 shadow-lg rounded-xl">
                        <SelectItem value="none">Aucun enseignant</SelectItem>
                        {teachers.map(teacher => (
                          <SelectItem key={teacher.id} value={teacher.id.toString()}>
                            {teacher.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {/* Class Field */}
                  <div className="space-y-2">
                    <Label htmlFor="class" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <BookMarked className="h-4 w-4" /> 
                      Classe
                    </Label>
                    <Select 
                      value={formData.class} 
                      onValueChange={(value) => setFormData({ ...formData, class: value })}
                    >
                      <SelectTrigger className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300">
                        <SelectValue placeholder="Sélectionner une classe" />
                      </SelectTrigger>
                      <SelectContent className="border-0 shadow-lg rounded-xl">
                        <SelectItem value="Seconde">Seconde</SelectItem>
                        <SelectItem value="Première ES">Première ES</SelectItem>
                        <SelectItem value="Première S">Première S</SelectItem>
                        <SelectItem value="Première L">Première L</SelectItem>
                        <SelectItem value="Terminale ES">Terminale ES</SelectItem>
                        <SelectItem value="Terminale S">Terminale S</SelectItem>
                        <SelectItem value="Terminale L">Terminale L</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {/* Student Count Field */}
                  <div className="space-y-2">
                    <Label htmlFor="studentCount" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <User2 className="h-4 w-4" /> 
                      Nombre d'étudiants
                    </Label>
                    <Input
                      id="studentCount"
                      type="number"
                      min="0"
                      value={formData.studentCount}
                      onChange={(e) => setFormData({ ...formData, studentCount: e.target.value })}
                      className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                    />
                  </div>
                  
                  {/* Schedule Field */}
                  <div className="space-y-2">
                    <Label htmlFor="schedule" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <Calendar className="h-4 w-4" /> 
                      Horaires
                    </Label>
                    <Input
                      id="schedule"
                      value={formData.schedule}
                      onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                      className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                      placeholder="ex: Lun-Mer-Ven 8h-10h"
                    />
                  </div>
                  
                  {/* Parent Subject Field */}
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="parentSubject" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <Layers className="h-4 w-4" /> 
                      Matière parente
                    </Label>
                    <Select 
                      value={formData.parentSubjectId} 
                      onValueChange={(value) => setFormData({ ...formData, parentSubjectId: value })}
                    >
                      <SelectTrigger className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300">
                        <SelectValue placeholder="Aucune (matière principale)" />
                      </SelectTrigger>
                      <SelectContent className="border-0 shadow-lg rounded-xl">
                        <SelectItem value="none">Aucune (matière principale)</SelectItem>
                        {getMainSubjects().map(subject => (
                          <SelectItem key={subject.id} value={subject.id.toString()}>
                            {subject.name} ({subject.code})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {/* Status Field */}
                  <div className="space-y-2">
                    <Label htmlFor="status" className="text-indigo-700 font-medium">Statut</Label>
                    <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                      <SelectTrigger className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300">
                        <SelectValue placeholder="Sélectionnez un statut" />
                      </SelectTrigger>
                      <SelectContent className="border-0 shadow-lg rounded-xl">
                        <SelectItem value="active" className="hover:bg-indigo-50 focus:bg-indigo-50">
                          <div className="flex items-center gap-2">
                            <Circle className="h-2 w-2 text-emerald-500" />
                            Actif
                          </div>
                        </SelectItem>
                        <SelectItem value="inactive" className="hover:bg-indigo-50 focus:bg-indigo-50">
                          <div className="flex items-center gap-2">
                            <Circle className="h-2 w-2 text-amber-500" />
                            Inactif
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <DialogFooter className="pt-4">
                  <Button 
                    type="submit"
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-md w-full py-2 text-base"
                  >
                    {editingSubject ? 'Mettre à jour' : 'Créer la matière'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </CardHeader>
        
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-indigo-500" />
              <Input
                placeholder="Rechercher par nom ou code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
              />
            </div>
            
            <div className="flex gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[160px] border-indigo-300/70 focus:ring-2 focus:ring-indigo-300">
                  <SelectValue placeholder="Tous statuts" />
                </SelectTrigger>
                <SelectContent className="border-0 shadow-lg rounded-xl">
                  <SelectItem value="all">Tous statuts</SelectItem>
                  <SelectItem value="active">Actif</SelectItem>
                  <SelectItem value="inactive">Inactif</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={teacherFilter} onValueChange={setTeacherFilter}>
                <SelectTrigger className="w-[180px] border-indigo-300/70 focus:ring-2 focus:ring-indigo-300">
                  <SelectValue placeholder="Tous enseignants" />
                </SelectTrigger>
                <SelectContent className="border-0 shadow-lg rounded-xl">
                  <SelectItem value="all">Tous enseignants</SelectItem>
                  {teachers.map(teacher => (
                    <SelectItem key={teacher.id} value={teacher.id.toString()}>
                      {teacher.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {/* Subjects Table */}
          <div className="rounded-lg border border-gray-200 shadow-sm">
            <Table className="min-w-full">
              <TableHeader className="bg-indigo-50">
                <TableRow>
                  <TableHead className="w-[25%] text-indigo-700">Matière</TableHead>
                  <TableHead className="w-[25%] text-indigo-700">Description</TableHead>
                  <TableHead className="text-center w-[60px] text-indigo-700">Coeff.</TableHead>
                  <TableHead className="w-[15%] text-indigo-700">Classe</TableHead>
                  <TableHead className="text-center w-[100px] text-indigo-700">Étudiants</TableHead>
                  <TableHead className="w-[100px] text-indigo-700">Statut</TableHead>
                  <TableHead className="text-right w-[140px] text-indigo-700">Actions</TableHead>
                </TableRow>
              </TableHeader>
              
              <TableBody>
                {subjects.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-12">
                      <div className="flex flex-col items-center justify-center">
                        <BookOpen className="h-12 w-12 text-indigo-300 mb-3" />
                        <h3 className="text-lg font-medium text-gray-900">Aucune matière trouvée</h3>
                        <p className="text-gray-500 mt-1">
                          {searchTerm || statusFilter || teacherFilter 
                            ? "Aucun résultat correspond à vos filtres" 
                            : "Commencez par ajouter une nouvelle matière"
                          }
                        </p>
                        <Button 
                          className="mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                          onClick={() => setIsDialogOpen(true)}
                        >
                          <Plus className="mr-2 h-4 w-4" />
                          Ajouter une matière
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  getMainSubjects().map(subject => renderSubjectRow(subject))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between py-6">
              <div className="text-sm text-gray-600 mb-4 sm:mb-0">
                Page {currentPage} sur {totalPages} • {stats.total || 0} matières
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="flex items-center border-indigo-300 text-indigo-700 hover:bg-indigo-50"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Précédent
                </Button>
                
                <div className="flex items-center">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }
                    
                    return (
                      <Button
                        key={pageNum}
                        variant={currentPage === pageNum ? "default" : "ghost"}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`h-10 w-10 ${
                          currentPage === pageNum 
                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' 
                            : 'text-indigo-700 hover:bg-indigo-50'
                        }`}
                      >
                        {pageNum}
                      </Button>
                    );
                  })}
                  
                  {totalPages > 5 && currentPage < totalPages - 2 && (
                    <span className="px-2 text-gray-500">...</span>
                  )}
                </div>
                
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="flex items-center border-indigo-300 text-indigo-700 hover:bg-indigo-50"
                >
                  Suivant
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quiz and Course Creation Dialog */}
      <QuizDialog
        isOpen={isQuizDialogOpen}
        onOpenChange={setIsQuizDialogOpen}
        subject={currentSubject}
        onSubmit={handleQuizSubmit}
        onClose={() => {
          setCurrentSubject(null);
        }}
      />
    </div>
  );
};

export default Subjects;