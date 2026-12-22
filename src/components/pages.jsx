import { Link, useParams } from "react-router-dom";

export const students = [
  { id: 1, name: "Ravi Kumar", dept: "CSE" },
  { id: 2, name: "Priya Sharma", dept: "ECE" },
  { id: 3, name: "Arjun Reddy", dept: "IT" }
];

export function Home() {
  return (
    <div className="card">
      <h2>Home</h2>
      <p>Students:</p>
      <ul>
        {students.map(s => (
          <li key={s.id}>
            <Link to={`/students/${s.id}`}>{s.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const About = () => (
  <div className="card">
    <h2>About</h2>
    <p>IARE MERN Laboratory.</p>
  </div>
);

export const Services = () => (
  <div className="card">
    <h2>Services</h2>
    <p>Training and projects.</p>
  </div>
);

export const Contact = () => (
  <div className="card">
    <h2>Contact</h2>
    <p>Dundigal, Hyderabad.</p>
  </div>
);

export function StudentDetails() {
  const { id } = useParams();
  const s = students.find(x => x.id === Number(id));

  if (!s) {
    return (
      <div className="card">
        <h2>Student {id} not found</h2>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Student Details</h2>
      <p>ID: {s.id}</p>
      <p>Name: {s.name}</p>
      <p>Department: {s.dept}</p>
      <Link to="/">← Back to Home</Link>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="card">
      <h2 className="error">404 – Page Not Found</h2>
      <Link to="/">Go Home</Link>
    </div>
  );
}