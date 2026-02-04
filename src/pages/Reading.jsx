import { useParams } from "react-router-dom";

const Reading = () => {
  const { lessonId } = useParams();
  return <h2>Reading Section - Lesson {lessonId}</h2>;
};

export default Reading;
