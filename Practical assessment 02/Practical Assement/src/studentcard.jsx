import "./StudentCard.css";

function StudentCard({ image, name, course, year, cgpa }) {
  return (
    <div className="card">
      <img src={image} alt={name} className="profile-img" />

      <div className="info">
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Course:</strong> {course}</p>
        <p><strong>Year:</strong> {year}</p>
        <p><strong>CGPA:</strong> {cgpa}</p>
      </div>
    </div>
  );
}

export default StudentCard;