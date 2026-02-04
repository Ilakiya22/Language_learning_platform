import { useNavigate, useParams } from "react-router-dom";
import "./Lessons.css";

const Lessons = () => {
  const { languageCode } = useParams();
  const navigate = useNavigate();

  const lessons = [
    {
      id: 1,
      title: "Alphabet",
      description: "Learn letters and pronunciation",
      duration: "10 mins",
      level: "Beginner",
      progress: 100,
    },
    {
      id: 2,
      title: "Basic Words",
      description: "Common daily words",
      duration: "15 mins",
      level: "Beginner",
      progress: 60,
    },
    {
      id: 3,
      title: "Simple Sentences",
      description: "Form short sentences",
      duration: "20 mins",
      level: "Beginner",
      progress: 0,
    },
  ];

  return (
    <div className="lessons-container">
      <h2>Lessons ({languageCode.toUpperCase()})</h2>

      <div className="lesson-list">
        {lessons.map((lesson) => (
          <div className="lesson-card" key={lesson.id}>
            <div className="lesson-info">
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>

              <div className="lesson-meta">
                <span>⏱ {lesson.duration}</span>
                <span className="badge">{lesson.level}</span>
              </div>

              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${lesson.progress}%` }}
                />
              </div>
            </div>

            <button
              className="lesson-btn"
              onClick={() => navigate(`/lesson/${lesson.id}`)}
            >
              {lesson.progress > 0 ? "Continue" : "Start"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Lessons;
