import { useParams, useNavigate } from "react-router-dom";
import "./LessonContent.css";

const lessonDetails = {
  english: {
    3: {
      title: "Simple Sentences",
      content: "Learn how to form basic English sentences like 'I am happy'.",
      question: "Choose the correct sentence:",
      options: [
        "I happy am",
        "I am happy",
        "Happy I am"
      ],
      answer: "I am happy"
    }
  }
};

function LessonContent() {
  const { language, lessonId } = useParams();
  const navigate = useNavigate();

  const lesson = lessonDetails[language]?.[lessonId];

  if (!lesson) return <h3>Lesson not found</h3>;

  const checkAnswer = (option) => {
    if (option === lesson.answer) {
      alert("Correct! Lesson Completed");
      navigate(`/lessons/${language}`);
    } else {
      alert(" Try again");
    }
  };

  return (
    <div className="lesson-content">
      <h2>{lesson.title}</h2>
      <p className="lesson-text">{lesson.content}</p>

      <h4>{lesson.question}</h4>

      <div className="options">
        {lesson.options.map((opt) => (
          <button key={opt} onClick={() => checkAnswer(opt)}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default LessonContent;
