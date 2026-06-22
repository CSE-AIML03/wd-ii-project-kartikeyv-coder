import "./App.css";
import StudentCard from "./studentcard";

function App() {
  const students = [
    {
      image: "https://randomuser.me/api/portraits/men/1.jpg",
      name: "Rahul Sharma",
      course: "B.Tech CSE",
      year: "3rd Year",
      cgpa: "8.5",
    },
    {
      image: "https://randomuser.me/api/portraits/women/2.jpg",
      name: "Priya Singh",
      course: "BCA",
      year: "2nd Year",
      cgpa: "9.1",
    },
  ];

  return (
    <div className="container">
      <h1>Student Profile Dashboard</h1>

      <div className="card-container">
        {students.map((student, index) => (
          <StudentCard
            key={index}
            image={student.image}
            name={student.name}
            course={student.course}
            year={student.year}
            cgpa={student.cgpa}
          />
        ))}
      </div>
    </div>
  );
}

export default App;