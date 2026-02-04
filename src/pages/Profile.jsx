import "./Profile.css";

function Profile() {
  return (
    <div className="profile-card">
      <h2>My Profile</h2>

      <div className="profile-row">
        <label>Name</label>
        <input value="Ilakiya" disabled />
      </div>

      <div className="profile-row">
        <label>Email</label>
        <input value="ilakiya@email.com" disabled />
      </div>

      <button className="btn">Edit Profile</button>
    </div>
  );
}

export default Profile;
