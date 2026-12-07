import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { UserPlus, RefreshCw } from 'lucide-react';
import StudentTable from '../components/StudentTable';
import ConfirmModal from '../components/ConfirmModal';
import { useStudentList } from '../hooks/useStudentList';

const Students = ({ showToast, onDataChanged, pageSize }) => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const studentList = useStudentList({
    initialSearch,
    pageSize: pageSize || 8,
    onAfterDelete: onDataChanged,
    showToast,
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-heading">All Registered Students</h2>
          <p className="page-description">
            Search, filter, view, update, or remove student records stored in MongoDB.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={studentList.fetchStudents}
            disabled={studentList.loading}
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

      <StudentTable
        title="Complete Student List"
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
            ? `Are you sure you want to permanently delete ${studentList.deleteTarget.name} (${studentList.deleteTarget.studentId})?`
            : ''
        }
        loading={studentList.deleting}
        onConfirm={studentList.confirmDelete}
        onCancel={() => studentList.setDeleteTarget(null)}
      />
    </div>
  );
};

export default Students;
