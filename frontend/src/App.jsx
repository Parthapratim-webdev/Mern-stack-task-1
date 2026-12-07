import React, { useState, useCallback, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import AddStudent from './pages/AddStudent';
import StudentDetails from './pages/StudentDetails';
import EditStudent from './pages/EditStudent';
import Settings from './pages/Settings';
import { studentService } from './services/api';

const getPageMeta = (pathname) => {
  if (pathname === '/') {
    return {
      title: 'Dashboard',
      subtitle: 'Overview & Student Management',
    };
  }
  if (pathname === '/students') {
    return {
      title: 'All Students',
      subtitle: 'Search, filter, and manage student records',
    };
  }
  if (pathname === '/students/add') {
    return {
      title: 'Add Student',
      subtitle: 'Register a new student into MongoDB',
    };
  }
  if (pathname.startsWith('/students/edit/')) {
    return {
      title: 'Edit Student',
      subtitle: 'Modify existing student information',
    };
  }
  if (pathname.startsWith('/students/')) {
    return {
      title: 'Student Details',
      subtitle: 'Complete student academic & contact profile',
    };
  }
  if (pathname === '/settings') {
    return {
      title: 'Settings',
      subtitle: 'API diagnostics and portal preferences',
    };
  }
  return {
    title: 'Student Management System',
    subtitle: 'MERN Stack Portal',
  };
};

function App() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [apiConnected, setApiConnected] = useState(true);
  const [recentStudents, setRecentStudents] = useState([]);
  const [pageSize, setPageSize] = useState(6);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const refreshGlobalStatus = useCallback(async () => {
    try {
      const [healthRes, statsRes] = await Promise.all([
        studentService.checkHealth(),
        studentService.getStats(),
      ]);
      setApiConnected(Boolean(healthRes.success));
      setRecentStudents(statsRes.data?.recentStudents || []);
    } catch {
      setApiConnected(false);
    }
  }, []);

  useEffect(() => {
    refreshGlobalStatus();
  }, [refreshGlobalStatus]);

  const handleStatsUpdated = useCallback((statsData) => {
    setApiConnected(true);
    if (statsData?.recentStudents) {
      setRecentStudents(statsData.recentStudents);
    }
  }, []);

  const { title, subtitle } = getPageMeta(location.pathname);

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        apiConnected={apiConnected}
      />

      <div className="app-main">
        <Navbar
          title={title}
          subtitle={subtitle}
          onOpenSidebar={() => setSidebarOpen(true)}
          recentStudents={recentStudents}
          apiConnected={apiConnected}
        />

        <main className="app-content">
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  showToast={showToast}
                  onStatsUpdated={handleStatsUpdated}
                  pageSize={pageSize}
                />
              }
            />
            <Route
              path="/students"
              element={
                <Students
                  showToast={showToast}
                  onDataChanged={refreshGlobalStatus}
                  pageSize={pageSize}
                />
              }
            />
            <Route
              path="/students/add"
              element={
                <AddStudent
                  showToast={showToast}
                  onDataChanged={refreshGlobalStatus}
                />
              }
            />
            <Route
              path="/students/edit/:id"
              element={
                <EditStudent
                  showToast={showToast}
                  onDataChanged={refreshGlobalStatus}
                />
              }
            />
            <Route
              path="/students/:id"
              element={
                <StudentDetails
                  showToast={showToast}
                  onDataChanged={refreshGlobalStatus}
                />
              }
            />
            <Route
              path="/settings"
              element={
                <Settings
                  pageSize={pageSize}
                  onPageSizeChange={setPageSize}
                  onHealthChange={setApiConnected}
                  showToast={showToast}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
