import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import "./App.css";

/* =========================
   COMMON HOME
========================= */

function Home() {
  return (
    <div className="page">
      <h1>Home Page</h1>
      <p>Welcome to React Router Projects</p>
    </div>
  );
}

/* =========================
   PROJECT 1
   STUDENT APP ROUTING
========================= */

function Students() {
  const students = [
    { name: "Rahul", course: "React JS" },
    { name: "Priya", course: "Python" },
    { name: "Arun", course: "JavaScript" }
  ];

  return (
    <div className="page">
      <h1>Students</h1>

      <div className="grid">
        {students.map((student, index) => (
          <div className="card" key={index}>
            <h3>{student.name}</h3>
            <p>{student.course}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AddStudent() {
  return (
    <div className="page">
      <h1>Add Student</h1>

      <div className="form-box">
        <input
          type="text"
          placeholder="Student Name"
        />

        <input
          type="text"
          placeholder="Course"
        />

        <button>Add Student</button>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="page">
      <h1>About</h1>
      <p>This is the Student App Routing Project.</p>
    </div>
  );
}

/* =========================
   PROJECT 2
   PRODUCT APP ROUTING
========================= */

function Products() {
  const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Headphones", price: 3000 }
  ];

  return (
    <div className="page">
      <h1>Products</h1>

      <div className="grid">
        {products.map((product, index) => (
          <div className="card" key={index}>
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>

            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Cart() {
  return (
    <div className="page">
      <h1>Cart</h1>

      <div className="card">
        <h3>🛒 Shopping Cart</h3>
        <p>Your cart items will appear here.</p>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <div className="page">
      <h1>Contact</h1>

      <div className="card">
        <p>Email: example@gmail.com</p>
        <p>Phone: 9876543210</p>
        <p>Location: Chennai</p>
      </div>
    </div>
  );
}

/* =========================
   PROJECT 3
   LMS ROUTING
========================= */

function Courses() {
  const courses = [
    "React JS",
    "Python",
    "JavaScript",
    "HTML & CSS"
  ];

  return (
    <div className="page">
      <h1>Courses</h1>

      <div className="grid">
        {courses.map((course, index) => (
          <div className="card" key={index}>
            <h3>📚 {course}</h3>
            <p>Available Course</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Trainers() {
  const trainers = [
    "John",
    "Priya",
    "David"
  ];

  return (
    <div className="page">
      <h1>Trainers</h1>

      <div className="grid">
        {trainers.map((trainer, index) => (
          <div className="card" key={index}>
            <h3>👨‍🏫 {trainer}</h3>
            <p>Professional Trainer</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="page">
      <h1>LMS Dashboard</h1>

      <div className="dashboard">
        <div className="dashboard-card">
          <h2>100</h2>
          <p>Students</p>
        </div>

        <div className="dashboard-card">
          <h2>10</h2>
          <p>Courses</p>
        </div>

        <div className="dashboard-card">
          <h2>5</h2>
          <p>Trainers</p>
        </div>
      </div>
    </div>
  );
}

/* =========================
   PROJECT 4
   EMPLOYEE SYSTEM ROUTING
========================= */

function Employees() {
  const employees = [
    {
      name: "Arun",
      role: "Developer"
    },
    {
      name: "Priya",
      role: "Designer"
    },
    {
      name: "Rahul",
      role: "Manager"
    }
  ];

  return (
    <div className="page">
      <h1>Employees</h1>

      <div className="grid">
        {employees.map((employee, index) => (
          <div className="card" key={index}>
            <h3>👨‍💼 {employee.name}</h3>
            <p>{employee.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Attendance() {
  return (
    <div className="page">
      <h1>Attendance</h1>

      <div className="card">
        <h3>Today's Attendance</h3>
        <p>Present: 28</p>
        <p>Absent: 2</p>
      </div>
    </div>
  );
}

function Leave() {
  return (
    <div className="page">
      <h1>Leave</h1>

      <div className="card">
        <h3>Leave Management</h3>
        <p>Pending Requests: 3</p>
        <p>Approved: 10</p>
      </div>
    </div>
  );
}

/* =========================
   NAVBAR
========================= */

function Navbar() {
  return (
    <nav className="navbar">

      <h2>React Router</h2>

      <div className="links">

        <Link to="/">
          Home
        </Link>

        {/* Project 1 */}
        <Link to="/students">
          Students
        </Link>

        <Link to="/add-student">
          Add Student
        </Link>

        <Link to="/about">
          About
        </Link>

        {/* Project 2 */}
        <Link to="/products">
          Products
        </Link>

        <Link to="/cart">
          Cart
        </Link>

        <Link to="/contact">
          Contact
        </Link>

        {/* Project 3 */}
        <Link to="/courses">
          Courses
        </Link>

        <Link to="/trainers">
          Trainers
        </Link>

        <Link to="/dashboard">
          Dashboard
        </Link>

        {/* Project 4 */}
        <Link to="/employees">
          Employees
        </Link>

        <Link to="/attendance">
          Attendance
        </Link>

        <Link to="/leave">
          Leave
        </Link>

      </div>

    </nav>
  );
}

/* =========================
   APP
========================= */

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Project 1 */}
        <Route
          path="/students"
          element={<Students />}
        />

        <Route
          path="/add-student"
          element={<AddStudent />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        {/* Project 2 */}
        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* Project 3 */}
        <Route
          path="/courses"
          element={<Courses />}
        />

        <Route
          path="/trainers"
          element={<Trainers />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Project 4 */}
        <Route
          path="/employees"
          element={<Employees />}
        />

        <Route
          path="/attendance"
          element={<Attendance />}
        />

        <Route
          path="/leave"
          element={<Leave />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;