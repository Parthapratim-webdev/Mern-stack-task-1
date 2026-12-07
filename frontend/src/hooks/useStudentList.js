import { useState, useEffect, useCallback } from 'react';
import { studentService, parseApiError } from '../services/api';

/**
 * Shared hook to fetch, search, filter, paginate, and delete students via the Express API.
 */
export const useStudentList = ({
  initialSearch = '',
  pageSize = 6,
  onAfterDelete,
  showToast,
} = {}) => {
  const [students, setStudents] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [department, setDepartment] = useState('All');
  const [status, setStatus] = useState('All');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Sync external initialSearch (e.g., from navbar quick search query param)
  useEffect(() => {
    setSearch(initialSearch);
    setDebouncedSearch(initialSearch);
    setPage(1);
  }, [initialSearch]);

  // Debounce search input to reduce redundant API calls while typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 250);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await studentService.getAll({
        search: debouncedSearch,
        department,
        status,
        page,
        limit: pageSize,
      });

      setStudents(response.data || []);
      setTotalCount(response.total ?? 0);
      setTotalPages(response.pagination?.totalPages ?? 1);
    } catch (err) {
      const parsed = parseApiError(err);
      setError(parsed.message);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, department, status, page, pageSize]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleDepartmentChange = (value) => {
    setDepartment(value);
    setPage(1);
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    setPage(1);
  };

  const handleClearFilters = () => {
    setSearch('');
    setDebouncedSearch('');
    setDepartment('All');
    setStatus('All');
    setPage(1);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await studentService.remove(deleteTarget._id);
      showToast?.(`${deleteTarget.name} (${deleteTarget.studentId}) deleted successfully.`, 'success');
      setDeleteTarget(null);

      // Step back a page if the last row on the current page was deleted
      if (students.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        await fetchStudents();
      }
      onAfterDelete?.();
    } catch (err) {
      const parsed = parseApiError(err);
      showToast?.(parsed.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return {
    students,
    totalCount,
    page,
    totalPages,
    setPage,
    search,
    setSearch,
    department,
    handleDepartmentChange,
    status,
    handleStatusChange,
    handleClearFilters,
    loading,
    error,
    fetchStudents,
    deleteTarget,
    setDeleteTarget,
    deleting,
    confirmDelete,
  };
};
