
import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000";

const departments = [
  "Computer Science",
  "Information Science",
  "Electronics and Communication",
  "Mechanical",
  "Civil"
];


const sampleDrives = [
  {
    _id: "1",
    company: "Google",
    role: "Software Engineer",
    package: "18 LPA",
    location: "Bangalore",
    minCGPA: 8,
    maxBacklogs: 0,
    eligibleDepartments: ["CSE", "ISE"],
    deadline: "2027-01-15",
    status: "Open"
  },
  {
    _id: "2",
    company: "Infosys",
    role: "System Engineer",
    package: "6 LPA",
    location: "Mysore",
    minCGPA: 6,
    maxBacklogs: 2,
    eligibleDepartments: ["CSE", "ISE", "ECE", "EEE"],
    deadline: "2027-01-20",
    status: "Open"
  },
  {
    _id: "3",
    company: "TCS",
    role: "Assistant System Engineer",
    package: "7 LPA",
    location: "Bangalore",
    minCGPA: 6,
    maxBacklogs: 0,
    eligibleDepartments: ["CSE", "ISE", "ECE"],
    deadline: "2027-01-18",
    status: "Open"
  },
  {
    _id: "4",
    company: "Wipro",
    role: "Project Engineer",
    package: "6.5 LPA",
    location: "Bangalore",
    minCGPA: 6,
    maxBacklogs: 1,
    eligibleDepartments: ["CSE", "ISE", "ECE"],
    deadline: "2027-01-22",
    status: "Open"
  },
  {
    _id: "5",
    company: "Accenture",
    role: "Associate Software Engineer",
    package: "6 LPA",
    location: "Bangalore",
    minCGPA: 6,
    maxBacklogs: 0,
    eligibleDepartments: ["CSE", "ISE", "ECE", "EEE"],
    deadline: "2027-01-25",
    status: "Open"
  },
  {
    _id: "6",
    company: "Cognizant",
    role: "Programmer Analyst",
    package: "5.5 LPA",
    location: "Pune",
    minCGPA: 6,
    maxBacklogs: 1,
    eligibleDepartments: ["CSE", "ISE", "ECE"],
    deadline: "2027-01-28",
    status: "Open"
  },
  {
    _id: "7",
    company: "Capgemini",
    role: "Software Engineer",
    package: "5 LPA",
    location: "Mumbai",
    minCGPA: 6,
    maxBacklogs: 0,
    eligibleDepartments: ["CSE", "ISE", "ECE"],
    deadline: "2027-02-01",
    status: "Open"
  },
  {
    _id: "8",
    company: "IBM",
    role: "Associate Developer",
    package: "8 LPA",
    location: "Bangalore",
    minCGPA: 7,
    maxBacklogs: 0,
    eligibleDepartments: ["CSE", "ISE"],
    deadline: "2027-02-05",
    status: "Open"
  },
  {
    _id: "9",
    company: "Deloitte",
    role: "Analyst",
    package: "7.5 LPA",
    location: "Hyderabad",
    minCGPA: 7,
    maxBacklogs: 0,
    eligibleDepartments: ["CSE", "ISE", "ECE"],
    deadline: "2027-02-08",
    status: "Open"
  },
  {
    _id: "10",
    company: "HCLTech",
    role: "Graduate Engineer Trainee",
    package: "4.5 LPA",
    location: "Chennai",
    minCGPA: 6,
    maxBacklogs: 1,
    eligibleDepartments: ["CSE", "ISE", "ECE", "EEE"],
    deadline: "2027-02-10",
    status: "Open"
  },
  {
    _id: "11",
    company: "Tech Mahindra",
    role: "Associate Software Engineer",
    package: "4 LPA",
    location: "Pune",
    minCGPA: 6,
    maxBacklogs: 1,
    eligibleDepartments: ["CSE", "ISE", "ECE"],
    deadline: "2027-02-12",
    status: "Open"
  },
  {
    _id: "12",
    company: "Amazon",
    role: "SDE Intern",
    package: "12 LPA",
    location: "Bangalore",
    minCGPA: 8,
    maxBacklogs: 0,
    eligibleDepartments: ["CSE", "ISE"],
    deadline: "2027-02-15",
    status: "Open"
  }
];


const sampleApplicants = [
  { id: 1, name: "Rahul Kumar", usn: "4MT23CS001", company: "Google" },
  { id: 2, name: "Ananya Rao", usn: "4MT23CS002", company: "Google" },
  { id: 3, name: "Arjun Shetty", usn: "4MT23CS003", company: "Google" },
  { id: 4, name: "Sneha M", usn: "4MT23CS004", company: "Google" }
];

function App() {
  const [page, setPage] = useState("home");
  const [role, setRole] = useState("student");
  const [user, setUser] = useState(null);

  const [drives, setDrives] = useState(sampleDrives);
  const [applications, setApplications] = useState([]);
  const [allocations, setAllocations] = useState([]);
  const [message, setMessage] = useState("");

  const [driveData, setDriveData] = useState({
    company: "",
    role: "",
    description: "",
    minCGPA: "",
    maxBacklogs: 0,
    eligibleDepartments: ["Computer Science"],
    package: "",
    location: "",
    deadline: "",
    status: "Open"
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    registerNumber: "",
    department: "Computer Science",
    graduationYear: "",
    cgpa: "",
    backlogs: 0
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const [allocationData, setAllocationData] = useState({
    studentId: "",
    panel: "Panel 1",
    date: "",
    time: ""
  });

  // Restore login session
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser);

        setUser(parsedUser);

        if (parsedUser.role === "PlacementOfficer") {
          setRole("officer");
          setPage("officer");
        } else if (parsedUser.role === "Student") {
          setRole("student");
          setPage("student");
        }
      } catch {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    }
  }, []);

  // Fetch placement drives
  useEffect(() => {
    const fetchDrives = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setDrives(sampleDrives);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/api/drives`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load drives.");
        }

        if (Array.isArray(data)) {
          setDrives(data);
        }
      } catch (error) {
        setMessage(error.message);
      }
    };

    fetchDrives();
  }, [user]);

  // Student registration
  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...registerData,
          graduationYear: Number(registerData.graduationYear),
          cgpa: Number(registerData.cgpa),
          backlogs: Number(registerData.backlogs),
          role: "Student"
        })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      setMessage("Registration successful. Please login.");

      setLoginData({
        email: registerData.email,
        password: ""
      });

      setRole("student");
      setPage("login");
    } catch (error) {
      setMessage(error.message || "Unable to register.");
    }
  };

  // Student and officer login
  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    const isOfficer = role === "officer";

    const loginURL = isOfficer
      ? `${API_URL}/api/officers/login`
      : `${API_URL}/api/auth/login`;

    try {
      const response = await fetch(loginURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: loginData.email.trim(),
          password: loginData.password
        })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      if (!data.token || !data.user) {
        throw new Error("Invalid login response from server.");
      }

      const loggedInUser = data.user;

      const expectedRole = isOfficer
        ? "PlacementOfficer"
        : "Student";

      if (loggedInUser.role !== expectedRole) {
        throw new Error("Please select the correct login type.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(loggedInUser));

      setUser(loggedInUser);

      if (loggedInUser.role === "PlacementOfficer") {
        setRole("officer");
        setPage("officer");
      } else {
        setRole("student");
        setPage("student");
      }

      setLoginData({
        email: "",
        password: ""
      });

      setMessage("Login successful.");
    } catch (error) {
      setMessage(error.message || "Unable to connect to server.");
    }
  };

  // Check student eligibility for a drive
  const isEligible = (drive) => {
    if (!user || user.role !== "Student") {
      return false;
    }

    const cgpa = Number(user.cgpa);
    const backlogs = Number(user.backlogs);

    if (
      user.cgpa === undefined ||
      user.cgpa === null ||
      user.backlogs === undefined ||
      user.backlogs === null ||
      !user.department
    ) {
      return false;
    }

    const cgpaEligible = cgpa >= Number(drive.minCGPA || 0);

    const backlogEligible =
      backlogs <= Number(drive.maxBacklogs ?? 0);

    const departmentEligible =
      !drive.eligibleDepartments ||
      drive.eligibleDepartments.length === 0 ||
      drive.eligibleDepartments.includes(user.department);

    return cgpaEligible && backlogEligible && departmentEligible;
  };

  // Apply for a placement drive
  const applyForDrive = (drive) => {
    if (!user || user.role !== "Student") {
      setMessage("Please login as a student to apply.");
      return;
    }

    if (!isEligible(drive)) {
      setMessage("You are not eligible for this placement drive.");
      return;
    }

    if (drive.status !== "Open") {
      setMessage("Applications are not open for this drive.");
      return;
    }

    const alreadyApplied = applications.some(
      (item) => item.driveId === drive._id
    );

    if (alreadyApplied) {
      setMessage("You have already applied for this drive.");
      return;
    }

    const newApplication = {
      driveId: drive._id,
      company: drive.company,
      role: drive.role,
      status: "Applied",
      appliedAt: new Date().toLocaleDateString()
    };

    setApplications((previous) => [
      ...previous,
      newApplication
    ]);

    setMessage(`Successfully applied to ${drive.company}.`);
  };

  // Interview allocation
  const allocateStudent = (e) => {
    e.preventDefault();

    const selectedStudent = sampleApplicants.find(
      (student) => student.id === Number(allocationData.studentId)
    );

    if (!selectedStudent) {
      setMessage("Please select a student.");
      return;
    }

    const clash = allocations.some((item) =>
      item.date === allocationData.date &&
      item.time === allocationData.time &&
      (
        item.panel === allocationData.panel ||
        item.studentId === selectedStudent.id
      )
    );

    if (clash) {
      setMessage(
        "Clash detected. This student or panel already has an interview at that time."
      );
      return;
    }

    setAllocations((previous) => [
      ...previous,
      {
        ...allocationData,
        studentId: selectedStudent.id,
        studentName: selectedStudent.name,
        usn: selectedStudent.usn,
        company: selectedStudent.company,
        status: "Scheduled"
      }
    ]);

    setAllocationData({
      studentId: "",
      panel: "Panel 1",
      date: "",
      time: ""
    });

    setMessage("Student allocated successfully.");
  };

  // Add placement drive
  const handleAddDrive = async (e) => {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login as a placement officer.");
      return;
    }

    if (driveData.eligibleDepartments.length === 0) {
      setMessage("Select at least one eligible department.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/drives`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...driveData,
          minCGPA: Number(driveData.minCGPA),
          maxBacklogs: Number(driveData.maxBacklogs)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to create drive.");
      }

      setDrives((previous) => [data, ...previous]);

      setDriveData({
        company: "",
        role: "",
        description: "",
        minCGPA: "",
        maxBacklogs: 0,
        eligibleDepartments: ["Computer Science"],
        package: "",
        location: "",
        deadline: "",
        status: "Open"
      });

      setMessage("Placement drive created successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Delete placement drive
  const handleDeleteDrive = async (driveId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this placement drive?"
    );

    if (!confirmDelete) return;

    const token = localStorage.getItem("token");

    try {
      const response = await fetch(`${API_URL}/api/drives/${driveId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete drive.");
      }

      setDrives((previous) =>
        previous.filter((drive) => drive._id !== driveId)
      );

      setApplications((previous) =>
        previous.filter((application) => application.driveId !== driveId)
      );

      setMessage("Placement drive deleted successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setApplications([]);
    setAllocations([]);
    setRole("student");
    setPage("home");

    setMessage("You have logged out successfully.");
  };

  // Student-specific data
  const eligibleDrives = drives.filter(isEligible);

  const myApplications = applications;

  const myAllocations = allocations.filter(
    (item) => item.usn === user?.registerNumber
  );

  const myNotifications = [
    ...myApplications.map((item) => ({
      id: `application-${item.driveId}`,
      title: "Application submitted",
      message: `Your application for ${item.company} has been submitted.`,
      date: item.appliedAt
    })),
    ...myAllocations.map((item, index) => ({
      id: `interview-${index}`,
      title: "Interview scheduled",
      message: `${item.company}: ${item.panel}, ${item.date} at ${item.time}.`,
      date: item.date
    }))
  ];

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <div className="brand" onClick={() => setPage("home")}>
          <span className="brand-icon">D</span>
          <span>DriveFlow</span>
        </div>

        <div className="nav-links">
          <button onClick={() => setPage("home")}>Home</button>

          <button onClick={() => setPage("drives")}>
            Placement Drives
          </button>

          {user?.role === "Student" && (
            <button onClick={() => setPage("student")}>
              My Dashboard
            </button>
          )}

          {user?.role === "PlacementOfficer" && (
            <button onClick={() => setPage("officer")}>
              Officer Dashboard
            </button>
          )}

          {!user ? (
            <>
              <button onClick={() => {
                setRole("student");
                setPage("register");
              }}>
                Register
              </button>

              <button className="nav-login" onClick={() => {
                setRole("student");
                setPage("login");
              }}>
                Login
              </button>
            </>
          ) : (
            <button className="nav-login" onClick={logout}>
              Logout
            </button>
          )}
        </div>
      </nav>

      {/* Messages */}
      {message && (
        <div className="message">
          {message}
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      {/* Home Page */}
      {page === "home" && (
        <main>
          <section className="hero">
            <div className="hero-content">
              <span className="eyebrow">CAMPUS PLACEMENT PORTAL</span>

              <h1>Your career journey starts here.</h1>

              <p>
                Discover placement opportunities, apply for company
                drives and stay updated with your interview schedule.
              </p>

              <div className="hero-buttons">
                <button onClick={() => setPage("drives")}>
                  Explore Drives
                </button>

                <button className="outline-btn" onClick={() => {
                  setRole("student");
                  setPage("register");
                }}>
                  Student Registration
                </button>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-card">
                <span>Placement opportunities</span>
                <h2>{drives.length}+</h2>
                <p>Explore available drives</p>

                <div className="visual-line"></div>

                <span>Interview allocation</span>
                <h2>Panel Wise</h2>
                <p>Know your assigned panel and schedule</p>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <span className="eyebrow">HOW IT WORKS</span>
              <h2>A simple placement process</h2>
            </div>

            <div className="feature-grid">
              <div className="feature-card">
                <span>01</span>
                <h3>Create your account</h3>
                <p>Register with your academic and personal details.</p>
              </div>

              <div className="feature-card">
                <span>02</span>
                <h3>Apply for drives</h3>
                <p>Check eligibility and apply for suitable companies.</p>
              </div>

              <div className="feature-card">
                <span>03</span>
                <h3>Get panel allocation</h3>
                <p>The placement officer assigns your interview panel.</p>
              </div>

              <div className="feature-card">
                <span>04</span>
                <h3>Track your progress</h3>
                <p>View interview details, application status and updates.</p>
              </div>
            </div>
          </section>

          <section className="login-section">
            <div>
              <span className="eyebrow">PORTAL ACCESS</span>
              <h2>Choose your login</h2>
              <p>Access the portal according to your role.</p>
            </div>

            <div className="login-cards">
              <div className="login-card">
                <h3>Student Portal</h3>
                <p>Apply for drives and view your interview allocation.</p>

                <button onClick={() => {
                  setRole("student");
                  setPage("login");
                }}>
                  Student Login
                </button>
              </div>

              <div className="login-card">
                <h3>Officer Portal</h3>
                <p>Manage placement drives and allocate students to panels.</p>

                <button onClick={() => {
                  setRole("officer");
                  setPage("login");
                }}>
                  Officer Login
                </button>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* Student Registration */}
      {page === "register" && (
        <section className="auth-section">
          <form className="auth-card" onSubmit={handleRegister}>
            <span className="eyebrow">STUDENT ACCOUNT</span>
            <h2>Create your account</h2>
            <p>Enter your details to register with DriveFlow.</p>

            <label>Full Name</label>
            <input
              required
              value={registerData.name}
              onChange={(e) => setRegisterData({
                ...registerData,
                name: e.target.value
              })}
              placeholder="Enter your name"
            />

            <label>Email</label>
            <input
              required
              type="email"
              value={registerData.email}
              onChange={(e) => setRegisterData({
                ...registerData,
                email: e.target.value
              })}
              placeholder="Enter your college email"
            />

            <label>Password</label>
            <input
              required
              type="password"
              minLength="6"
              value={registerData.password}
              onChange={(e) => setRegisterData({
                ...registerData,
                password: e.target.value
              })}
              placeholder="Create a password"
            />

            <label>USN / Register Number</label>
            <input
              required
              value={registerData.registerNumber}
              onChange={(e) => setRegisterData({
                ...registerData,
                registerNumber: e.target.value
              })}
              placeholder="Enter your USN"
            />

            <label>Department</label>
            <select
              value={registerData.department}
              onChange={(e) => setRegisterData({
                ...registerData,
                department: e.target.value
              })}
            >
              {departments.map((department) => (
                <option key={department}>{department}</option>
              ))}
            </select>

            <label>Graduation Year</label>
            <input
              required
              type="number"
              min="2000"
              value={registerData.graduationYear}
              onChange={(e) => setRegisterData({
                ...registerData,
                graduationYear: e.target.value
              })}
              placeholder="e.g. 2027"
            />

            <div className="form-row">
              <div>
                <label>CGPA</label>
                <input
                  required
                  type="number"
                  min="0"
                  max="10"
                  step="0.01"
                  value={registerData.cgpa}
                  onChange={(e) => setRegisterData({
                    ...registerData,
                    cgpa: e.target.value
                  })}
                  placeholder="e.g. 8.2"
                />
              </div>

              <div>
                <label>Backlogs</label>
                <input
                  required
                  type="number"
                  min="0"
                  step="1"
                  value={registerData.backlogs}
                  onChange={(e) => setRegisterData({
                    ...registerData,
                    backlogs: e.target.value
                  })}
                />
              </div>
            </div>

            <button type="submit" className="primary-btn">
              Create Account
            </button>

            <p className="auth-switch">
              Already registered?{" "}
              <span onClick={() => setPage("login")}>Login</span>
            </p>
          </form>
        </section>
      )}

      {/* Login */}
      {page === "login" && (
        <section className="auth-section">
          <form className="auth-card" onSubmit={handleLogin}>
            <span className="eyebrow">WELCOME BACK</span>

            <h2>
              {role === "student" ? "Student Login" : "Officer Login"}
            </h2>

            <p>Sign in to continue to your dashboard.</p>

            <div className="role-switch">
              <button
                type="button"
                className={role === "student" ? "active" : ""}
                onClick={() => {
                  setRole("student");
                  setMessage("");
                }}
              >
                Student
              </button>

              <button
                type="button"
                className={role === "officer" ? "active" : ""}
                onClick={() => {
                  setRole("officer");
                  setMessage("");
                }}
              >
                Officer
              </button>
            </div>

            <label>Email</label>
            <input
              required
              type="email"
              value={loginData.email}
              onChange={(e) => setLoginData({
                ...loginData,
                email: e.target.value
              })}
              placeholder="Enter your email"
            />

            <label>Password</label>
            <input
              required
              type="password"
              value={loginData.password}
              onChange={(e) => setLoginData({
                ...loginData,
                password: e.target.value
              })}
              placeholder="Enter your password"
            />

            <button type="submit" className="primary-btn">
              Login
            </button>

            {role === "student" && (
              <p className="auth-switch">
                New student?{" "}
                <span onClick={() => setPage("register")}>
                  Register here
                </span>
              </p>
            )}
          </form>
        </section>
      )}

      {/* Placement Drives */}
      {page === "drives" && (
        <section className="section dashboard-section">
          <span className="eyebrow">OPPORTUNITIES</span>
          <h2>Placement Drives</h2>
          <p>Explore available company opportunities.</p>

          <div className="drive-grid">
            {drives.map((drive) => {
              const eligible = isEligible(drive);

              const alreadyApplied = applications.some(
                (item) => item.driveId === drive._id
              );

              return (
                <div className="drive-card" key={drive._id}>
                  <span className="status-tag">
                    {drive.status || "Open"}
                  </span>

                  <h3>{drive.company}</h3>
                  <p>{drive.role || drive.jobTitle}</p>

                  <div className="drive-info">
                    <span>Package</span>
                    <strong>{drive.package || "As per company"}</strong>
                  </div>

                  <div className="drive-info">
                    <span>Location</span>
                    <strong>{drive.location || "Not specified"}</strong>
                  </div>

                  <div className="drive-info">
                    <span>Minimum CGPA</span>
                    <strong>{drive.minCGPA ?? "Not specified"}</strong>
                  </div>

                  <div className="drive-info">
                    <span>Maximum Backlogs</span>
                    <strong>{drive.maxBacklogs ?? "Not specified"}</strong>
                  </div>

                  {user?.role === "Student" && (
                    <p>
                      {eligible
                        ? "You are eligible for this drive."
                        : "You do not meet the eligibility criteria."}
                    </p>
                  )}

                  {!user ? (
                    <button onClick={() => {
                      setRole("student");
                      setPage("login");
                    }}>
                      Login to Apply
                    </button>
                  ) : user.role === "Student" ? (
                    <button
                      disabled={
                        !eligible ||
                        alreadyApplied ||
                        drive.status !== "Open"
                      }
                      onClick={() => applyForDrive(drive)}
                    >
                      {alreadyApplied
                        ? "Already Applied"
                        : !eligible
                        ? "Not Eligible"
                        : drive.status !== "Open"
                        ? "Applications Closed"
                        : "Apply Now"}
                    </button>
                  ) : (
                    <p>Officer account: application access is for students.</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Student Dashboard */}
      {page === "student" && (
        <section className="section dashboard-section">
          <span className="eyebrow">STUDENT DASHBOARD</span>

          <h2>Welcome, {user?.name || "Student"}</h2>

          <p>Manage your profile, applications and interview schedule.</p>

          {/* Dashboard Statistics */}
          <div className="stats-grid">
            <div className="stat-card">
              <span>Total Placement Drives</span>
              <h2>{drives.length}</h2>
            </div>

            <div className="stat-card">
              <span>Eligible Drives</span>
              <h2>{eligibleDrives.length}</h2>
            </div>

            <div className="stat-card">
              <span>Applications</span>
              <h2>{myApplications.length}</h2>
            </div>

            <div className="stat-card">
              <span>Interviews Allocated</span>
              <h2>{myAllocations.length}</h2>
            </div>
          </div>

          {/* Student Profile */}
          <div className="allocation-section">
            <h3>My Student Profile</h3>

            <div className="list-card">
              <strong>Name</strong>
              <span>{user?.name || "Not available"}</span>
            </div>

            <div className="list-card">
              <strong>Email</strong>
              <span>{user?.email || "Not available"}</span>
            </div>

            <div className="list-card">
              <strong>USN / Register Number</strong>
              <span>{user?.registerNumber || "Not available"}</span>
            </div>

            <div className="list-card">
              <strong>Department</strong>
              <span>{user?.department || "Not available"}</span>
            </div>

            <div className="list-card">
              <strong>Graduation Year</strong>
              <span>{user?.graduationYear ?? "Not available"}</span>
            </div>

            <div className="list-card">
              <strong>CGPA</strong>
              <span>{user?.cgpa ?? "Not available"}</span>
            </div>

            <div className="list-card">
              <strong>Backlogs</strong>
              <span>{user?.backlogs ?? "Not available"}</span>
            </div>
          </div>

          {/* Eligible Drives */}
          <div className="allocation-section">
            <h3>Eligible Placement Drives</h3>
            <p>These are the drives matching your academic details.</p>

            {eligibleDrives.length === 0 ? (
              <p>
                No eligible placement drives are currently available.
              </p>
            ) : (
              <div className="drive-grid">
                {eligibleDrives.map((drive) => {
                  const alreadyApplied = applications.some(
                    (item) => item.driveId === drive._id
                  );

                  return (
                    <div className="drive-card" key={drive._id}>
                      <span className="status-tag">
                        {drive.status}
                      </span>

                      <h3>{drive.company}</h3>
                      <p>{drive.role}</p>

                      <div className="drive-info">
                        <span>Package</span>
                        <strong>{drive.package || "Not specified"}</strong>
                      </div>

                      <div className="drive-info">
                        <span>Location</span>
                        <strong>{drive.location || "Not specified"}</strong>
                      </div>

                      <button
                        disabled={
                          alreadyApplied || drive.status !== "Open"
                        }
                        onClick={() => applyForDrive(drive)}
                      >
                        {alreadyApplied
                          ? "Already Applied"
                          : drive.status !== "Open"
                          ? "Applications Closed"
                          : "Apply Now"}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* My Applications */}
          <div className="allocation-section">
            <h3>My Applications</h3>

            {myApplications.length === 0 ? (
              <p>
                You have not applied for any placement drives yet.
              </p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Job Role</th>
                      <th>Applied Date</th>
                      <th>Application Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {myApplications.map((item) => (
                      <tr key={item.driveId}>
                        <td>{item.company}</td>
                        <td>{item.role}</td>
                        <td>{item.appliedAt}</td>
                        <td>{item.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Interview Schedule */}
          <div className="allocation-section">
            <h3>My Interview Schedule</h3>

            {myAllocations.length === 0 ? (
              <p>
                No interview panel has been assigned to you yet.
              </p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Panel</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {myAllocations.map((item, index) => (
                      <tr key={index}>
                        <td>{item.company}</td>
                        <td>{item.panel}</td>
                        <td>{item.date}</td>
                        <td>{item.time}</td>
                        <td>{item.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="allocation-section">
            <h3>Notifications</h3>

            {myNotifications.length === 0 ? (
              <p>You have no new notifications.</p>
            ) : (
              myNotifications.map((notification) => (
                <div className="list-card" key={notification.id}>
                  <strong>{notification.title}</strong>
                  <span>{notification.message}</span>
                  <span>{notification.date}</span>
                </div>
              ))
            )}
          </div>
        </section>
      )}

      {/* Placement Officer Dashboard */}
      {page === "officer" && (
        <section className="section dashboard-section">
          <span className="eyebrow">PLACEMENT OFFICER</span>

          <h2>Welcome, {user?.name || "Officer"}</h2>

          <p>Manage placement drives and allocate students to interview panels.</p>

          <div className="stats-grid">
            <div className="stat-card">
              <span>Placement Drives</span>
              <h2>{drives.length}</h2>
            </div>

            <div className="stat-card">
              <span>Sample Applicants</span>
              <h2>{sampleApplicants.length}</h2>
            </div>

            <div className="stat-card">
              <span>Students Allocated</span>
              <h2>{allocations.length}</h2>
            </div>
          </div>

          {/* Add Placement Drive */}
          <div className="allocation-section">
            <h3>Add New Placement Drive</h3>
            <p>Enter company and eligibility details.</p>

            <form className="allocation-form" onSubmit={handleAddDrive}>
              <label>Company Name</label>
              <input
                required
                value={driveData.company}
                onChange={(e) => setDriveData({
                  ...driveData,
                  company: e.target.value
                })}
                placeholder="e.g. Google"
              />

              <label>Job Role</label>
              <input
                required
                value={driveData.role}
                onChange={(e) => setDriveData({
                  ...driveData,
                  role: e.target.value
                })}
                placeholder="e.g. Software Engineer"
              />

              <label>Job Description</label>
              <textarea
                value={driveData.description}
                onChange={(e) => setDriveData({
                  ...driveData,
                  description: e.target.value
                })}
                placeholder="Enter job description"
              />

              <label>Minimum CGPA</label>
              <input
                required
                type="number"
                min="0"
                max="10"
                step="0.01"
                value={driveData.minCGPA}
                onChange={(e) => setDriveData({
                  ...driveData,
                  minCGPA: e.target.value
                })}
              />

              <label>Maximum Backlogs</label>
              <input
                required
                type="number"
                min="0"
                step="1"
                value={driveData.maxBacklogs}
                onChange={(e) => setDriveData({
                  ...driveData,
                  maxBacklogs: e.target.value
                })}
              />

              <label>Eligible Departments</label>
              <select
                multiple
                value={driveData.eligibleDepartments}
                onChange={(e) => setDriveData({
                  ...driveData,
                  eligibleDepartments: Array.from(
                    e.target.selectedOptions,
                    (option) => option.value
                  )
                })}
              >
                {departments.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>

              <label>Package</label>
              <input
                value={driveData.package}
                onChange={(e) => setDriveData({
                  ...driveData,
                  package: e.target.value
                })}
                placeholder="e.g. 8 LPA"
              />

              <label>Job Location</label>
              <input
                value={driveData.location}
                onChange={(e) => setDriveData({
                  ...driveData,
                  location: e.target.value
                })}
                placeholder="e.g. Bangalore"
              />

              <label>Application Deadline</label>
              <input
                required
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={driveData.deadline}
                onChange={(e) => setDriveData({
                  ...driveData,
                  deadline: e.target.value
                })}
              />

              <label>Drive Status</label>
              <select
                value={driveData.status}
                onChange={(e) => setDriveData({
                  ...driveData,
                  status: e.target.value
                })}
              >
                <option value="Open">Open</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Closed">Closed</option>
              </select>

              <button type="submit" className="primary-btn">
                Add Placement Drive
              </button>
            </form>
          </div>

          {/* Manage Drives */}
          <div className="allocation-section">
            <h3>Manage Placement Drives</h3>
            <p>View and delete existing placement drives.</p>

            {drives.length === 0 ? (
              <p>No placement drives available.</p>
            ) : (
              <div className="drive-grid">
                {drives.map((drive) => (
                  <div className="drive-card" key={drive._id}>
                    <h3>{drive.company}</h3>
                    <p>{drive.role}</p>
                    <p>Package: {drive.package || "Not specified"}</p>
                    <p>Status: {drive.status}</p>

                    <button
                      className="primary-btn"
                      onClick={() => handleDeleteDrive(drive._id)}
                    >
                      Delete Drive
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Interview Allocation */}
          <div className="allocation-section">
            <h3>Panel-wise Interview Allocation</h3>
            <p>Select a student and assign an interview panel.</p>

            <form className="allocation-form" onSubmit={allocateStudent}>
              <label>Select Student</label>

              <select
                required
                value={allocationData.studentId}
                onChange={(e) => setAllocationData({
                  ...allocationData,
                  studentId: e.target.value
                })}
              >
                <option value="">Choose applicant</option>

                {sampleApplicants.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.name} - {student.usn}
                  </option>
                ))}
              </select>

              <label>Select Interview Panel</label>

              <select
                value={allocationData.panel}
                onChange={(e) => setAllocationData({
                  ...allocationData,
                  panel: e.target.value
                })}
              >
                <option>Panel 1</option>
                <option>Panel 2</option>
                <option>Panel 3</option>
              </select>

              <label>Interview Date</label>

              <input
                required
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={allocationData.date}
                onChange={(e) => setAllocationData({
                  ...allocationData,
                  date: e.target.value
                })}
              />

              <label>Interview Time</label>

              <input
                required
                type="time"
                value={allocationData.time}
                onChange={(e) => setAllocationData({
                  ...allocationData,
                  time: e.target.value
                })}
              />

              <button type="submit" className="primary-btn">
                Allocate Student
              </button>
            </form>
          </div>

          {/* Allocated Students */}
          <div className="allocation-section">
            <h3>Allocated Students</h3>

            {allocations.length === 0 ? (
              <p>No students allocated yet.</p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>USN</th>
                      <th>Company</th>
                      <th>Panel</th>
                      <th>Date</th>
                      <th>Time</th>
                    </tr>
                  </thead>

                  <tbody>
                    {allocations.map((item, index) => (
                      <tr key={index}>
                        <td>{item.studentName}</td>
                        <td>{item.usn}</td>
                        <td>{item.company}</td>
                        <td>{item.panel}</td>
                        <td>{item.date}</td>
                        <td>{item.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <strong>DriveFlow</strong>
        <p>Campus Placement Drive Management System</p>
      </footer>

    </div>
  );
}

export default App;
