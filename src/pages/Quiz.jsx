import { useParams } from "react-router-dom";

const Quiz = () => {
  const { lessonId } = useParams();
  return <h2>Quiz Section - Lesson {lessonId}</h2>;
};

export default Quiz;
