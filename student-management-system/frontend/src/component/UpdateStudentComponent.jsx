import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getStudentById, updateStudent } from "../services/studentService";

function UpdateStudentComponent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  // LOAD EXISTING DATA
  useEffect(() => {
    getStudentById(id).then(res => {
      setFirstName(res.data.firstName);
      setLastName(res.data.lastName);
      setEmail(res.data.email);
    });
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();

    updateStudent(id, { firstName, lastName, email })
      .then(() => navigate("/students"))
      .catch(err => {
        console.error(err);
        alert("Update failed");
      });
  };

  return (
    <div className="container mt-4">
      <div className="card col-md-6 offset-md-3">
        <h3 className="text-center">Update Student</h3>

        <div className="card-body">
          <form onSubmit={handleUpdate}>
            <input
              className="form-control mb-2"
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
              placeholder="First Name"
            />

            <input
              className="form-control mb-2"
              value={lastName}
              onChange={e => setLastName(e.target.value)}
              placeholder="Last Name"
            />

            <input
              type="email"
              className="form-control mb-3"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Email"
            />

            <button type="submit" className="btn btn-success">
              Update
            </button>
            <button
              type="button"
              className="btn btn-danger ms-2"
              onClick={() => navigate("/students")}
            >
              Cancel
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UpdateStudentComponent;
