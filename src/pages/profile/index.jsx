import styles from "./styles.module.css";
import { jwtDecode } from "jwt-decode";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { logout } from "../../redux/slices/authSlice";

function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const savedToken = localStorage.getItem("token");
  const userData = savedToken ? jwtDecode(savedToken) : null;

  const logoutUser = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        {userData ? (
          <>
            Welcome, {userData.user.email}
          </>
        ) : (
          "User is not authorized"
        )}
      </h1>

      {userData && (
        <button className={styles.button} onClick={logoutUser}>
          Sign Out
        </button>
      )}
    </div>
  );
}

export default Profile;