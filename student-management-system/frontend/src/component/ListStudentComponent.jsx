import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStudents, deleteStudent } from "../services/studentService";

function ListStudentComponent() {
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    loadStudents(page, search);
  }, [page, search]);

  const loadStudents = (pageNumber, keyword) => {
    getStudents(pageNumber, 5, keyword).then(res => {
      setStudents(res.data.content);
      setTotalPages(res.data.totalPages);
    });
  };

  const handleDelete = (id) => {
    deleteStudent(id).then(() => loadStudents(page, search));
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(0); // reset page on new search
  };

  return (
    <div>
      <h2 className="text-center mt-5">Student List</h2>

      {/* Search Box */}
      <div className="d-flex justify-content-between mb-3">
        <button
          className="btn btn-success"
          onClick={() => navigate("/add-student")}
        >
          Add Student
        </button>
        <input
          type="text"
          className="form-control w-25"
          placeholder="Search by name"
          value={search}
          onChange={handleSearchChange}
        />
      </div>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.firstName}</td>
              <td>{student.lastName}</td>
              <td>{student.email}</td>
              <td>
                <button
                  className="btn btn-info btn-sm me-2"
                  onClick={() => navigate(`/view-student/${student.id}`)}
                >
                  View
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="d-flex justify-content-center mt-3">
        <button
          className="btn btn-secondary me-2"
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span className="align-self-center">
          Page {page + 1} of {totalPages}
        </span>

        <button
          className="btn btn-secondary ms-2"
          disabled={page + 1 === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ListStudentComponent;
