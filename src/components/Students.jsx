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
import { Trash2, Edit, Plus, Search, Eye, EyeOff, ChevronLeft, ChevronRight, User2, Book, Phone, Mail, KeyRound, UserSquare2, Pencil, UserPlus, Dice5, Circle, Calendar, GraduationCap } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

const Students = () => {
  const { getStudents, createStudent, updateStudent, deleteStudent, getStudentStats } = useAuth();
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    class: '',
    phone: '',
    dateOfBirth: '',
    password: '',
    status: 'active'
  });

  const loadStudents = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: 10,
        ...(searchTerm && { search: searchTerm }),
        ...(statusFilter && { status: statusFilter }),
        ...(classFilter && { class: classFilter })
      };
      
      const response = await getStudents(params);
      setStudents(response.data || []);
      setTotalPages(response.pagination?.pages || 1);
    } catch (err) {
      setError('Erreur lors du chargement des étudiants: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const statsData = await getStudentStats();
      setStats(statsData);
    } catch (err) {
      console.error('Erreur lors du chargement des statistiques:', err);
    }
  };

  useEffect(() => {
    loadStudents();
    loadStats();
  }, [currentPage, searchTerm, statusFilter, classFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, formData);
      } else {
        await createStudent(formData);
      }
      
      setIsDialogOpen(false);
      setEditingStudent(null);
      setFormData({
        name: '',
        email: '',
        class: '',
        phone: '',
        dateOfBirth: '',
        password: '',
        status: 'active'
      });
      loadStudents();
      loadStats();
    } catch (err) {
      setError('Erreur lors de la sauvegarde: ' + err.message);
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setFormData({
      name: student.name || '',
      email: student.email || '',
      class: student.class || '',
      phone: student.phone || '',
      dateOfBirth: student.dateOfBirth ? student.dateOfBirth.split('T')[0] : '',
      password: '',
      status: student.status || 'active'
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id) => {
    setIsDeleting(true);
    try {
      await deleteStudent(id);
      loadStudents();
      loadStats();
    } catch (err) {
      setError('Erreur lors de la suppression: ' + err.message);
    } finally {
      setIsDeleting(false);
      setDeleteConfirmId(null);
    }
  };

  const generatePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let password = '';
    for (let i = 0; i < 8; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData({ ...formData, password });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      class: '',
      phone: '',
      dateOfBirth: '',
      password: '',
      status: 'active'
    });
    setEditingStudent(null);
  };

  const calculateAge = (dateOfBirth) => {
    if (!dateOfBirth) return '-';
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age + ' ans';
  };

  if (loading && students.length === 0) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-transparent bg-gradient-to-br from-indigo-50 to-blue-50 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-indigo-700">Total Étudiants</div>
              <div className="p-3 rounded-full bg-indigo-100 text-indigo-600">
                <User2 className="h-5 w-5" />
              </div>
            </div>
            <div className="text-3xl font-bold mt-2 text-indigo-800">{stats.total || 0}</div>
          </CardContent>
        </Card>
        
        <Card className="border-transparent bg-gradient-to-br from-emerald-50 to-green-50 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-emerald-700">Actifs</div>
              <div className="p-3 rounded-full bg-emerald-100 text-emerald-600">
                <User2 className="h-5 w-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-emerald-700 mt-2">{stats.active || 0}</div>
          </CardContent>
        </Card>
        
        <Card className="border-transparent bg-gradient-to-br from-amber-50 to-orange-50 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-amber-700">Inactifs</div>
              <div className="p-3 rounded-full bg-amber-100 text-amber-600">
                <User2 className="h-5 w-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-amber-700 mt-2">{stats.inactive || 0}</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Card */}
      <Card className="border-0 bg-gradient-to-br from-indigo-50 to-white shadow-lg rounded-xl overflow-hidden">
        <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-indigo-500/10 px-6 py-5">
          <div className="space-y-1">
            <CardTitle className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
              <GraduationCap className="h-6 w-6" />
              Gestion des Étudiants
            </CardTitle>
            <CardDescription className="text-indigo-500/90 font-medium">
              Gérez les comptes des étudiants de l'établissement
            </CardDescription>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-md transition-all hover:scale-[1.03]">
                <Plus className="mr-2 h-4 w-4" />
                <span className="font-semibold">Ajouter un étudiant</span>
              </Button>
            </DialogTrigger>
            
            <DialogContent className="sm:max-w-md rounded-2xl border-0 bg-gradient-to-b from-indigo-50 to-white shadow-xl">
              <DialogHeader className="space-y-2">
                <div className="bg-indigo-100/80 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto">
                  {editingStudent ? 
                    <Pencil className="h-6 w-6 text-indigo-600" /> : 
                    <UserPlus className="h-6 w-6 text-indigo-600" />
                  }
                </div>
                <DialogTitle className="text-center text-xl font-bold text-indigo-800">
                  {editingStudent ? 'Modifier l\'étudiant' : 'Nouvel étudiant'}
                </DialogTitle>
                <DialogDescription className="text-center text-indigo-600/90">
                  {editingStudent 
                    ? 'Modifiez les informations ci-dessous' 
                    : 'Ajoutez un nouvel étudiant à votre établissement'
                  }
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-4 px-1">
                <div className="space-y-4">
                  {/* Name Field */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <User2 className="h-4 w-4" /> 
                      <span>Nom complet</span>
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
                  
                  {/* Email Field */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <Mail className="h-4 w-4" /> 
                      <span>Email</span>
                      <span className="text-rose-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                      required
                    />
                  </div>
                  
                  {/* Class Field */}
                  <div className="space-y-2">
                    <Label htmlFor="class" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <GraduationCap className="h-4 w-4" /> 
                      <span>Classe</span>
                      <span className="text-rose-500">*</span>
                    </Label>
                    <Select 
                      value={formData.class} 
                      onValueChange={(value) => setFormData({ ...formData, class: value })}
                    >
                      <SelectTrigger className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300">
                        <SelectValue placeholder="Sélectionnez une classe" />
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
                  
                  {/* Phone Field */}
<div className="space-y-2">
  <Label htmlFor="phone" className="flex items-center gap-2 text-indigo-700 font-medium">
    <Phone className="h-4 w-4" /> 
    Téléphone
  </Label>
  <Input
    id="phone"
    type="number" // Change le type en number
    value={formData.phone}
    onChange={(e) => {
      // Convertit en nombre et limite à 8 chiffres
      const value = e.target.value;
      if (value.length <= 8) {
        setFormData({ ...formData, phone: value.replace(/\D/g, '') });
      }
    }}
    onKeyPress={(e) => {
      // Bloque les caractères non-numériques
      if (!/[0-9]/.test(e.key)) {
        e.preventDefault();
      }
    }}
    className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
    maxLength={8} // Limite visuelle pour les navigateurs
  />
</div>
                  
                  {/* Date of Birth Field */}
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <Calendar className="h-4 w-4" /> 
                      Date de naissance
                    </Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                      className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300"
                    />
                  </div>
                  
                  {/* Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="flex items-center gap-2 text-indigo-700 font-medium">
                      <KeyRound className="h-4 w-4" /> 
                      <span>Mot de passe</span>
                      {!editingStudent && <span className="text-rose-500">*</span>}
                    </Label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          required={!editingStudent}
                          placeholder={editingStudent ? "Laisser vide pour ne pas changer" : "Minimum 8 caractères"}
                          className="border-indigo-300/70 focus:ring-2 focus:ring-indigo-300 pr-10"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3 text-indigo-500 hover:text-indigo-700 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={generatePassword}
                        className="border-indigo-300 text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 whitespace-nowrap"
                      >
                        <Dice5 className="h-4 w-4 mr-1" />
                        Générer
                      </Button>
                    </div>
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
                    {editingStudent ? 'Mettre à jour' : 'Créer le compte'}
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
                placeholder="Rechercher par nom ou email..."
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
              
              <Select value={classFilter} onValueChange={setClassFilter}>
                <SelectTrigger className="w-[180px] border-indigo-300/70 focus:ring-2 focus:ring-indigo-300">
                  <SelectValue placeholder="Toutes classes" />
                </SelectTrigger>
                <SelectContent className="border-0 shadow-lg rounded-xl">
                  <SelectItem value="all">Toutes classes</SelectItem>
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
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {/* Students Table */}
          <div className="rounded-lg border border-gray-200 shadow-sm">
            <Table className="min-w-[800px]">
              <TableHeader className="bg-indigo-50">
                <TableRow>
                  <TableHead className="w-[20%] text-indigo-700">Étudiant</TableHead>
                  <TableHead className="w-[20%] text-indigo-700">Email</TableHead>
                  <TableHead className="text-indigo-700">Classe</TableHead>
                  <TableHead className="text-indigo-700">Téléphone</TableHead>
                  <TableHead className="text-indigo-700">Âge</TableHead>
                  <TableHead className="text-indigo-700">Statut</TableHead>
                  <TableHead className="text-right text-indigo-700">Actions</TableHead>
                </TableRow>
              </TableHeader>
              
              <TableBody>
                {students.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-12">
                      <div className="flex flex-col items-center justify-center">
                        <User2 className="h-12 w-12 text-indigo-300 mb-3" />
                        <h3 className="text-lg font-medium text-gray-900">Aucun étudiant trouvé</h3>
                        <p className="text-gray-500 mt-1">
                          {searchTerm || statusFilter || classFilter 
                            ? "Aucun résultat correspond à vos filtres" 
                            : "Commencez par ajouter un nouvel étudiant"
                          }
                        </p>
                        <Button 
                          className="mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                          onClick={() => setIsDialogOpen(true)}
                        >
                          <Plus className="mr-2 h-4 w-4" />
                          Ajouter un étudiant
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  students.map((student) => (
                    <TableRow key={student.id} className="hover:bg-indigo-50/50 transition-colors">
                      <TableCell>
                        <div className="flex items-center">
                          <div className="bg-indigo-100 p-2 rounded-full mr-3">
                            <User2 className="h-5 w-5 text-indigo-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{student.name}</div>
                            <div className="text-sm text-gray-500">ID: {student.id}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Mail className="h-4 w-4 mr-2 text-indigo-500" />
                          <span className="truncate max-w-[160px]">{student.email}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <GraduationCap className="h-4 w-4 mr-2 text-indigo-500" />
                          <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full text-xs font-medium">
                            {student.class}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {student.phone ? (
                          <div className="flex items-center">
                            <Phone className="h-4 w-4 mr-2 text-indigo-500" />
                            <span className="font-mono">{student.phone}</span>
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {calculateAge(student.dateOfBirth)}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          className={student.status === 'active' 
                            ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" 
                            : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                          }
                        >
                          <div className="flex items-center gap-1.5">
                            <Circle className="h-2 w-2" />
                            {student.status === 'active' ? 'Actif' : 'Inactif'}
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleEdit(student)}
                            className="text-indigo-600 border-indigo-200 hover:bg-indigo-100"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          
                          <Dialog 
                            open={deleteConfirmId === student.id} 
                            onOpenChange={(open) => setDeleteConfirmId(open ? student.id : null)}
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
                                  Êtes-vous sûr de vouloir supprimer {student.name} ? Cette action est irréversible.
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
                                  onClick={() => handleDelete(student.id)}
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
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between py-6">
              <div className="text-sm text-gray-600 mb-4 sm:mb-0">
                Page {currentPage} sur {totalPages} • {stats.total || 0} étudiants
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
    </div>
  );
};

export default Students;