import { useNavigate } from "react-router-dom";
import "./Languages.css";

const Languages = () => {
  const navigate = useNavigate();

  const languages = [
    { code: "en", name: "English", level: "Beginner" },
    { code: "es", name: "Spanish", level: "Beginner" },
    { code: "fr", name: "French", level: "Intermediate" },
    { code: "de", name: "German", level: "Beginner" },
    { code: "jp", name: "Japanese", level: "Beginner" },
    { code: "kr", name: "Korean", level: "Beginner" },
    { code: "ta", name: "Tamil", level: "Advanced" },
  ];

  return (
    <div className="languages-container">
      <h2>Choose a Language </h2>

      <div className="language-cards">
        {languages.map((lang) => (
          <div className="language-card" key={lang.code}>
            <h3>{lang.name}</h3>
            <p>{lang.level}</p>

            <button onClick={() => navigate(`/lessons/${lang.code}`)}>
              Start Learning
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Languages;
