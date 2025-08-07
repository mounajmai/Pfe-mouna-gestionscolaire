import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Configuration de l'API
const API_BASE_URL = 'http://localhost:8000/api';

// Service API pour les appels HTTP
class ApiService {
  static async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = localStorage.getItem('token');
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  static async get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  static async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  static async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  static async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    const token = localStorage.getItem('token');
    if (token) {
      // Récupérer les informations de l'utilisateur
      ApiService.get('/me')
        .then(userData => {
          setUser(userData);
        })
        .catch(error => {
          console.error('Failed to get user info:', error);
          localStorage.removeItem('token');
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password, role = 'admin') => {
    try {
      const response = await ApiService.post('/login_check', {
        email,
        password
      });

      if (response.token) {
        localStorage.setItem('token', response.token);
        
        // Récupérer les informations de l'utilisateur
        const userData = await ApiService.get('/me');
        
        // Vérifier que le rôle correspond
        if (userData.role !== role) {
          localStorage.removeItem('token');
          return { 
            success: false, 
            error: `Ce compte n'est pas autorisé pour le rôle ${role}` 
          };
        }

        // Vérifier le statut pour les enseignants et étudiants
        if ((role === 'teacher' || role === 'student') && userData.status === 'inactive') {
          localStorage.removeItem('token');
          return { 
            success: false, 
            error: 'Compte désactivé. Contactez l\'administration.' 
          };
        }

        setUser(userData);
        return { success: true };
      } else {
        return { success: false, error: 'Token non reçu' };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const register = async (userData) => {
    try {
      const response = await ApiService.post('/register', userData);
      
      if (response.user) {
        // Connecter automatiquement après inscription
        const loginResult = await login(userData.email, userData.password, userData.role || 'student');
        return loginResult;
      }
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const updateUser = async (updatedUserData) => {
    try {
      const response = await ApiService.put('/profile', updatedUserData);
      
      if (response.user) {
        setUser(response.user);
        return { success: true };
      }
      
      return { success: false, error: 'Erreur lors de la mise à jour' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    try {
      await ApiService.put('/change-password', {
        currentPassword,
        newPassword
      });
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  // Services pour les données
  const getTeachers = async (params = {}) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const endpoint = `/teachers${queryString ? `?${queryString}` : ''}`;
      return await ApiService.get(endpoint);
    } catch (error) {
      throw error;
    }
  };

  const getTeacher = async (id) => {
    try {
      return await ApiService.get(`/teachers/${id}`);
    } catch (error) {
      throw error;
    }
  };

  const createTeacher = async (teacherData) => {
    try {
      return await ApiService.post('/teachers', teacherData);
    } catch (error) {
      throw error;
    }
  };

  const updateTeacher = async (id, teacherData) => {
    try {
      return await ApiService.put(`/teachers/${id}`, teacherData);
    } catch (error) {
      throw error;
    }
  };

  const deleteTeacher = async (id) => {
    try {
      return await ApiService.delete(`/teachers/${id}`);
    } catch (error) {
      throw error;
    }
  };

  const getTeacherStats = async () => {
    try {
      return await ApiService.get('/teachers/stats');
    } catch (error) {
      throw error;
    }
  };

  const getStudents = async (params = {}) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const endpoint = `/students${queryString ? `?${queryString}` : ''}`;
      return await ApiService.get(endpoint);
    } catch (error) {
      throw error;
    }
  };

  const getStudent = async (id) => {
    try {
      return await ApiService.get(`/students/${id}`);
    } catch (error) {
      throw error;
    }
  };

  const createStudent = async (studentData) => {
    try {
      return await ApiService.post('/students', studentData);
    } catch (error) {
      throw error;
    }
  };

  const updateStudent = async (id, studentData) => {
    try {
      return await ApiService.put(`/students/${id}`, studentData);
    } catch (error) {
      throw error;
    }
  };

  const deleteStudent = async (id) => {
    try {
      return await ApiService.delete(`/students/${id}`);
    } catch (error) {
      throw error;
    }
  };

  const getStudentStats = async () => {
    try {
      return await ApiService.get('/students/stats');
    } catch (error) {
      throw error;
    }
  };

  const getSubjects = async (params = {}) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const endpoint = `/subjects${queryString ? `?${queryString}` : ''}`;
      return await ApiService.get(endpoint);
    } catch (error) {
      throw error;
    }
  };

  const getSubject = async (id) => {
    try {
      return await ApiService.get(`/subjects/${id}`);
    } catch (error) {
      throw error;
    }
  };

  const createSubject = async (subjectData) => {
    console.log("Données envoyées à l'API /subjects :", subjectData);
    try {
      return await ApiService.post('/subjects', subjectData);
    } catch (error) {
      throw error;
    }
  };

  const updateSubject = async (id, subjectData) => {
    try {
      return await ApiService.put(`/subjects/${id}`, subjectData);
    } catch (error) {
      throw error;
    }
  };

  const deleteSubject = async (id) => {
    try {
      return await ApiService.delete(`/subjects/${id}`);
    } catch (error) {
      throw error;
    }
  };

  const getSubjectStats = async () => {
    try {
      return await ApiService.get('/subject/stats');
    } catch (error) {
      throw error;
    }
  };

  // Fonction pour récupérer les statistiques du tableau de bord
  const getDashboardStats = async () => {
    try {
      return await ApiService.get('/dashboard/stats');
    } catch (error) {
      throw error;
    }
  };

  // Récupérer les matières de l'enseignant connecté
  const getTeacherSubjects = async () => {
    if (!user || !user.id) {
      throw new Error("Utilisateur non connecté ou ID manquant");
    }
    try {
      const response = await ApiService.get(`/subjects?teacher.id=${user.id}`);
      return response;
    } catch (error) {
      throw error;
    }
  };

  // Méthodes de compatibilité avec l'ancien système
  const getSubjectsByTeacher = (teacherName) => {
    return [];
  };

  const getStudentSubjects = (studentClass) => {
    return [];
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateUser,
    changePassword,
    loading,
    
    // Services API
    getTeachers,
    getTeacher,
    createTeacher,
    updateTeacher,
    deleteTeacher,
    getTeacherStats,
    
    getStudents,
    getStudent,
    createStudent,
    updateStudent,
    deleteStudent,
    getStudentStats,
    
    getSubjects,
    getSubject,
    createSubject,
    updateSubject,
    deleteSubject,
    getSubjectStats,
    
    // Statistiques du dashboard
    getDashboardStats,
    
    // Méthodes de compatibilité
    getSubjectsByTeacher,
    getStudentSubjects,
    
    // Nouvelle fonction pour les matières de l'enseignant
    getTeacherSubjects,
    
    // Service API direct pour les cas spéciaux
    ApiService
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};