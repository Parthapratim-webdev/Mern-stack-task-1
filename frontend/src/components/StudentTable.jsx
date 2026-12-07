import React from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  Pencil,
  Trash2,
  Users,
  ChevronLeft,
  ChevronRight,
  UserPlus,
} from 'lucide-react';
import SearchBar from './SearchBar';
import Loading from './Loading';
import {
  DEPARTMENTS,
  ENROLLMENT_STATUSES,
  getInitials,
  getStatusBadgeClass,
} from '../constants/studentOptions';

const StudentTable = ({
  title = 'Student Records',
  students,
  totalCount,
  loading,
  error,
  onRetry,
  search,
  onSearchChange,
  department,
  onDepartmentChange,
  status,
  onStatusChange,
  onClearFilters,
  page,
  totalPages,
  onPageChange,
  onDeleteRequest,
}) => {
  const hasActiveFilters = Boolean(search || department !== 'All' || status !== 'All');

  return (
    <section className="card table-section-card">
      <div className="table-toolbar">
        <div className="table-toolbar-title">
          <h2>{title}</h2>
          <span className="count-chip">{totalCount} total</span>
        </div>

        <div className="filters-row">
          <SearchBar value={search} onChange={onSearchChange} />

          <select
            className="filter-select"
            value={department}
            onChange={(e) => onDepartmentChange(e.target.value)}
            aria-label="Filter by department"
          >
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All Statuses</option>
            {ENROLLMENT_STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <div className="empty-state">
          <div
            className="empty-icon-box"
            style={{ background: 'var(--color-danger-bg)', color: 'var(--color-danger)' }}
          >
            <Users size={26} />
          </div>
          <h3>Unable to load students</h3>
          <p>{error}</p>
          {onRetry && (
            <button type="button" className="btn btn-primary btn-sm" onClick={onRetry}>
              Retry Connection
            </button>
          )}
        </div>
      ) : students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon-box">
            <Users size={26} />
          </div>
          <h3>
            {hasActiveFilters ? 'No matching students found' : 'No students registered yet'}
          </h3>
          <p>
            {hasActiveFilters
              ? 'Try adjusting your search query, department, or status filters.'
              : 'Get started by registering your first student into the MongoDB database.'}
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            {hasActiveFilters && onClearFilters && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onClearFilters}
              >
                Clear Filters
              </button>
            )}
            <Link to="/students/add" className="btn btn-primary btn-sm">
              <UserPlus size={15} />
              Add Student
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student._id}>
                    <td>
                      <span className="student-id-badge">{student.studentId}</span>
                    </td>
                    <td>
                      <div className="student-name-cell">
                        <div className="student-avatar">{getInitials(student.name)}</div>
                        <span className="student-name-text">{student.name}</span>
                      </div>
                    </td>
                    <td>{student.email}</td>
                    <td>{student.department}</td>
                    <td>{student.academicYear}</td>
                    <td>
                      <span className={`status-badge ${getStatusBadgeClass(student.status)}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>
                      <div className="actions-group">
                        <Link
                          to={`/students/${student._id}`}
                          className="action-icon-btn view"
                          title="View Details"
                          aria-label={`View ${student.name}`}
                        >
                          <Eye size={15} />
                        </Link>
                        <Link
                          to={`/students/edit/${student._id}`}
                          className="action-icon-btn edit"
                          title="Edit Student"
                          aria-label={`Edit ${student.name}`}
                        >
                          <Pencil size={15} />
                        </Link>
                        <button
                          type="button"
                          className="action-icon-btn delete"
                          title="Delete Student"
                          aria-label={`Delete ${student.name}`}
                          onClick={() => onDeleteRequest(student)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List */}
          <div className="mobile-student-list">
            {students.map((student) => (
              <div key={student._id} className="mobile-student-card">
                <div className="mobile-student-top">
                  <div className="student-name-cell">
                    <div className="student-avatar">{getInitials(student.name)}</div>
                    <div>
                      <div className="student-name-text">{student.name}</div>
                      <span style={{ fontSize: '12px', color: 'var(--color-primary)', fontWeight: 600 }}>
                        {student.studentId}
                      </span>
                    </div>
                  </div>
                  <span className={`status-badge ${getStatusBadgeClass(student.status)}`}>
                    {student.status}
                  </span>
                </div>

                <div className="mobile-student-meta">
                  <div>
                    <strong>Dept:</strong> {student.department}
                  </div>
                  <div>
                    <strong>Year:</strong> {student.academicYear}
                  </div>
                  <div style={{ gridColumn: '1 / -1', wordBreak: 'break-all' }}>
                    <strong>Email:</strong> {student.email}
                  </div>
                </div>

                <div className="mobile-student-actions">
                  <Link
                    to={`/students/${student._id}`}
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                  >
                    <Eye size={14} /> View
                  </Link>
                  <Link
                    to={`/students/edit/${student._id}`}
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                  >
                    <Pencil size={14} /> Edit
                  </Link>
                  <button
                    type="button"
                    className="btn btn-danger-outline btn-sm"
                    onClick={() => onDeleteRequest(student)}
                    aria-label={`Delete ${student.name}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination-bar">
            <div className="pagination-info">
              Page <strong>{page}</strong> of <strong>{totalPages}</strong> ({totalCount}{' '}
              {totalCount === 1 ? 'record' : 'records'})
            </div>

            <div className="pagination-controls">
              <button
                type="button"
                className="page-btn"
                disabled={page <= 1}
                onClick={() => onPageChange(page - 1)}
                aria-label="Previous page"
              >
                <ChevronLeft size={16} />
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  className={`page-btn ${page === pageNum ? 'active' : ''}`}
                  onClick={() => onPageChange(pageNum)}
                >
                  {pageNum}
                </button>
              ))}

              <button
                type="button"
                className="page-btn"
                disabled={page >= totalPages}
                onClick={() => onPageChange(page + 1)}
                aria-label="Next page"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default StudentTable;
