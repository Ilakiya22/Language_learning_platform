import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div>
      <h1 className="page-title">Welcome back </h1>
      <p className="page-subtitle">
        Track your progress and continue learning
      </p>

      <div className="stats">
        <div className="stat-card">
          <div className="stat-icon"></div>
          <div className="stat-info">
            <h4>Courses</h4>
            <p>5</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"></div>
          <div className="stat-info">
            <h4>Streak</h4>
            <p>7 Days</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"></div>
          <div className="stat-info">
            <h4>Progress</h4>
            <p>62%</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏱</div>
          <div className="stat-info">
            <h4>Time Spent</h4>
            <p>12 hrs</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
