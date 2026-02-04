import { useParams } from "react-router-dom";

const Listening = () => {
  const { lessonId } = useParams();
  return <h2>Listening Section - Lesson {lessonId}</h2>;
};

export default Listening;
