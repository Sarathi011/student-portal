import { auth } from "../firebase";
import "./Profile.css";

function Profile() {
  const user = auth.currentUser;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h1>👤 Student Profile</h1>

        <table>
          <tbody>
            <tr>
              <td><b>Name</b></td>
              <td>{user?.displayName || "P. S. Sarathi"}</td>
            </tr>

            <tr>
              <td><b>Email</b></td>
              <td>{user?.email}</td>
            </tr>

            <tr>
              <td><b>User ID</b></td>
              <td>{user?.uid}</td>
            </tr>

            <tr>
              <td><b>Email Verified</b></td>
              <td>{user?.emailVerified ? "Yes" : "No"}</td>
            </tr>

            <tr>
              <td><b>Department</b></td>
              <td>Computer Science and Engineering</td>
            </tr>

            <tr>
              <td><b>Year</b></td>
              <td>III Year</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Profile;