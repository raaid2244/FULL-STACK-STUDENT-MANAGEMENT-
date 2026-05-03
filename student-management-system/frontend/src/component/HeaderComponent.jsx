import { NavLink, useNavigate } from "react-router-dom";

function HeaderComponent() {
  const navigate = useNavigate();

  const handleUpdate = () => {
    const id = prompt("Enter the student id:");
    if (!id) return;

    navigate(`/update-student/${id}`);
  };

  return (
    <header className="header">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark" role="navigation">
        <div className="container-fluid">
          <NavLink className="navbar-brand" to="/students">
            <h3 className="mb-1">Student Management System</h3>
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav">
              <NavLink className="nav-link btn btn-link text-light" to="/add-student">
                Add Student
              </NavLink>

              {/* Update via prompt + navigation */}
              <button
                className="nav-link btn btn-link text-light"
                onClick={handleUpdate}
                style={{ textDecoration: "none" }}
              >
                Update Student
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default HeaderComponent;
