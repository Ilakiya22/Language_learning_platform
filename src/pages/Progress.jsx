import "./Progress.css";

const Progress = () => {
  return (
    <>
      <h1>Your Progress 📊</h1>

      <div className="progress-box">
        <p>English</p>
        <div className="bar">
          <div className="fill" style={{ width: "62%" }}></div>
        </div>

        <p>Spanish</p>
        <div className="bar">
          <div className="fill" style={{ width: "30%" }}></div>
        </div>
      </div>
    </>
  );
};

export default Progress;
