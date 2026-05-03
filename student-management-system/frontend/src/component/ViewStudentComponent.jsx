import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStudentById } from "../services/studentService";

function ViewStudentComponent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getStudentById(id)
      .then(res => setStudent(res.data))
      .catch(() => setError("Unable to load student"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="container mt-4">
      <div className="card col-md-6 offset-md-3">
        <h3 className="text-center mt-3">View Student Details</h3>

        <div className="card-body">
          <p><strong>First Name:</strong> {student.firstName}</p>
          <p><strong>Last Name:</strong> {student.lastName}</p>
          <p><strong>Email:</strong> {student.email}</p>

          <button
            className="btn btn-secondary mt-3"
            onClick={() => navigate("/students")}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewStudentComponent;
