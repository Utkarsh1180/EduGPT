import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null until logged in

  const login = (userData) => {
    // userData = { name, email }
    setUser({
      name: userData.name,
      email: userData.email,
      avatar: userData.name?.charAt(0)?.toUpperCase() || 'U',
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      courses: [],
      stats: {
        studyHours: 0,
        quizzesPassed: 0,
        notesGenerated: 0,
        streak: 0,
      },
      recentActivity: [],
      tasks: [],
    });
  };

  const logout = () => setUser(null);

  const addCourse = (course) => {
    setUser((prev) => ({
      ...prev,
      courses: [
        ...prev.courses,
        {
          id: Date.now(),
          name: course.name,
          subject: course.subject,
          progress: 0,
          color: course.color || 'bg-primary-500',
          textColor: course.color?.replace('bg-', 'text-') || 'text-primary-500',
        },
      ],
    }));
  };

  const updateProgress = (courseId, progress) => {
    setUser((prev) => ({
      ...prev,
      courses: prev.courses.map((c) =>
        c.id === courseId ? { ...prev, progress } : c
      ),
    }));
  };

  const addActivity = (activity) => {
    setUser((prev) => ({
      ...prev,
      recentActivity: [
        { ...activity, time: 'Just now', id: Date.now() },
        ...prev.recentActivity.slice(0, 9), // keep last 10
      ],
      stats: {
        ...prev.stats,
        ...(activity.type === 'Quiz' ? { quizzesPassed: prev.stats.quizzesPassed + 1 } : {}),
        ...(activity.type === 'Notes' ? { notesGenerated: prev.stats.notesGenerated + 1 } : {}),
      },
    }));
  };

  const addTask = (task) => {
    setUser((prev) => ({
      ...prev,
      tasks: [
        ...prev.tasks,
        { id: Date.now(), title: task, time: 'Flexible', completed: false, category: 'General' },
      ],
    }));
  };

  const toggleTask = (taskId) => {
    setUser((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t)),
    }));
  };

  return (
    <UserContext.Provider value={{ user, login, logout, addCourse, updateProgress, addActivity, addTask, toggleTask }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
