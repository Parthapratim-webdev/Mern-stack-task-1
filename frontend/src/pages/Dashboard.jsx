import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Cpu,
  UserCheck,
  Building2,
  UserPlus,
  RefreshCw,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import StudentTable from '../components/StudentTable';
import ConfirmModal from '../components/ConfirmModal';
import { studentService, parseApiError } from '../services/api';
import { useStudentList } from '../hooks/useStudentList';

const Dashboard = ({ showToast, onStatsUpdated, pageSize }) => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    computerScienceStudents: 0,
    activeStudents: 0,
    totalDepartments: 0,
    departmentBreakdown: [],
  });
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState('');

  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError('');
    try {
      const response = await studentService.getStats();
      setStats(response.data);
      onStatsUpdated?.(response.data);
    } catch (err) {
      const parsed = parseApiError(err);
      setStatsError(parsed.message);
    } finally {
      setStatsLoading(false);
    }
  }, [onStatsUpdated]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const studentList = useStudentList({
    pageSize: pageSize || 6,
    onAfterDelete: fetchStats,
    showToast,
  });

  const handleRefreshAll = () => {
    fetchStats();
    studentList.fetchStudents();
  };

  const maxDeptCount = Math.max(
    1,
    ...(stats.departmentBreakdown || []).map((item) => item.count)
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-heading">Academic Overview</h2>
          <p className="page-description">
            Real-time student statistics and directory powered by MongoDB &amp; Express.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleRefreshAll}
            disabled={statsLoading || studentList.loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
          <Link to="/students/add" className="btn btn-primary">
            <UserPlus size={16} />
            Add Student
          </Link>
        </div>
      </div>

      {statsError && (
        <div className="alert alert-danger" role="alert">
          <div className="alert-content">
            <span>{statsError}</span>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={fetchStats}>
            Retry
          </button>
        </div>
      )}

      <div className="stats-grid">
        <StatCard
          title="Total Students"
          value={statsLoading ? '—' : stats.totalStudents}
          helper="Registered in MongoDB"
          icon={Users}
          tone="indigo"
        />
        <StatCard
          title="Computer Science Students"
          value={statsLoading ? '—' : stats.computerScienceStudents}
          helper="Department enrollment"
          icon={Cpu}
          tone="blue"
        />
        <StatCard
          title="Active Students"
          value={statsLoading ? '—' : stats.activeStudents}
          helper="Currently enrolled"
          icon={UserCheck}
          tone="green"
        />
        <StatCard
          title="Total Departments"
          value={statsLoading ? '—' : stats.totalDepartments}
          helper="Active academic divisions"
          icon={Building2}
          tone="orange"
        />
      </div>

      {stats.departmentBreakdown?.length > 0 && (
        <section className="card dept-overview-card">
          <div className="dept-overview-header">
            <div>
              <h3 style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--color-text)' }}>
                Department Distribution
              </h3>
              <p style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                Live student headcount across all 5 engineering departments
              </p>
            </div>
            <Link to="/students" style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-primary)' }}>
              View Full Directory →
            </Link>
          </div>

          <div className="dept-bars-grid">
            {stats.departmentBreakdown.map((dept) => {
              const widthPercent = Math.round((dept.count / maxDeptCount) * 100);
              return (
                <div key={dept.department} className="dept-pill-item">
                  <div className="dept-pill-top">
                    <span
                      style={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {dept.department}
                    </span>
                    <span className="dept-pill-count">{dept.count}</span>
                  </div>
                  <div className="dept-progress-track">
                    <div
                      className="dept-progress-fill"
                      style={{ width: `${dept.count === 0 ? 0 : Math.max(12, widthPercent)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <StudentTable
        title="Student Directory"
        students={studentList.students}
        totalCount={studentList.totalCount}
        loading={studentList.loading}
        error={studentList.error}
        onRetry={studentList.fetchStudents}
        search={studentList.search}
        onSearchChange={studentList.setSearch}
        department={studentList.department}
        onDepartmentChange={studentList.handleDepartmentChange}
        status={studentList.status}
        onStatusChange={studentList.handleStatusChange}
        onClearFilters={studentList.handleClearFilters}
        page={studentList.page}
        totalPages={studentList.totalPages}
        onPageChange={studentList.setPage}
        onDeleteRequest={studentList.setDeleteTarget}
      />

      <ConfirmModal
        isOpen={Boolean(studentList.deleteTarget)}
        title="Delete Student Record"
        message={
          studentList.deleteTarget
            ? `Are you sure you want to permanently delete ${studentList.deleteTarget.name} (${studentList.deleteTarget.studentId}) from MongoDB? This action cannot be undone.`
            : ''
        }
        loading={studentList.deleting}
        onConfirm={studentList.confirmDelete}
        onCancel={() => studentList.setDeleteTarget(null)}
      />
    </div>
  );
};

export default Dashboard;
