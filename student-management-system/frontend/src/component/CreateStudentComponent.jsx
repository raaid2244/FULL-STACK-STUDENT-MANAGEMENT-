import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createStudent } from "../services/studentService";

function CreateStudentComponent() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const saveStudent = (e) => {
    e.preventDefault();

    if (!firstName || !lastName || !email) {
      alert("All fields are required");
      return;
    }

    const student = { firstName, lastName, email };

    createStudent(student).then(() => {
      navigate("/students");
    });
  };

  return (
    <div className="container mt-4">
      <div className="card col-md-6 offset-md-3">
        <h3 className="text-center mt-3">Add Student</h3>

        <div className="card-body">
          <form onSubmit={saveStudent}>
            <div className="form-group mb-2">
              <label>First Name</label>
              <input
                className="form-control"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>

            <div className="form-group mb-2">
              <label>Last Name</label>
              <input
                className="form-control"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>

            <div className="form-group mb-3">
              <label>Email Id</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-success">
              Save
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

export default CreateStudentComponent;
