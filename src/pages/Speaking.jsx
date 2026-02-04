import { useParams } from "react-router-dom";

const Speaking = () => {
  const { lessonId } = useParams();
  return <h2>Speaking Section - Lesson {lessonId}</h2>;
};

export default Speaking;
