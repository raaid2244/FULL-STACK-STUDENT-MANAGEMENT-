import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./App.css";

import ListStudentComponent from "./component/ListStudentComponent";
import HeaderComponent from "./component/HeaderComponent";
import CreateStudentComponent from "./component/CreateStudentComponent";
import UpdateStudentComponent from "./component/UpdateStudentComponent";
import ViewStudentComponent from "./component/ViewStudentComponent";

function App() {
  return (
    <Router>
      <div className="app-container">
      <HeaderComponent />

      <main className="content">
      <div className="container">
        <Routes>
          <Route path="/" element={<ListStudentComponent />} />
          <Route path="/students" element={<ListStudentComponent />} />
          <Route path="/add-student" element={<CreateStudentComponent />} />
          <Route path="/update-student/:id" element={<UpdateStudentComponent />} />
          <Route path="/view-student/:id" element={<ViewStudentComponent />} />
        </Routes>
      </div>
      </main>
      </div>
    </Router>
  );
}

export default App;
