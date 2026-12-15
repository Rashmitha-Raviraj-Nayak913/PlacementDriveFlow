
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Drive = require("./models/Drive");

const sampleDrives = [
  {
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

const seedDrives = async () => {
  try {
    await connectDB();

    let inserted = 0;
    let existing = 0;

    for (const drive of sampleDrives) {
      const result = await Drive.updateOne(
        {
          company: drive.company,
          role: drive.role
        },
        {
          $setOnInsert: drive
        },
        {
          upsert: true
        }
      );

      if (result.upsertedCount > 0) {
        inserted++;
      } else {
        existing++;
      }
    }

    console.log("Drive seeding completed!");
    console.log("New drives inserted:", inserted);
    console.log("Already existing:", existing);
    console.log("Total sample drives:", sampleDrives.length);

  } catch (error) {
    console.error("Seeding error:", error.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

seedDrives();
