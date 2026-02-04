import { useParams } from "react-router-dom";

const Writing = () => {
  const { lessonId } = useParams();
  return <h2>Writing Section - Lesson {lessonId}</h2>;
};

export default Writing;
