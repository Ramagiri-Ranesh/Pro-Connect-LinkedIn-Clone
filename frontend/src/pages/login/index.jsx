import UserLayout from "@/layouts/UserLayout";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./style.module.css";
import { loginUser, registerUser } from "@/config/redux/action/authAction";
import { reset, emptyMessage } from "@/config/redux/reducer/authReducer";

export default function LoginComponent() {
  const authState = useSelector((state) => state.auth);
  const router = useRouter();

  const dispatch = useDispatch();

  const [userLoginMethod, setUserLoginMethod] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    if (authState.loggedIn) {
      router.push("/dashboard");
    }
  }, [authState.loggedIn]);

  useEffect(() => {
    if (localStorage.getItem("token")) {
      router.push("/dashboard");
    }
  }, []);

  useEffect(() => {
    dispatch(emptyMessage());
  }, [userLoginMethod, dispatch]);

  const handleRegister = () => {
    if (!username || !email || !password || !name) {
      alert("All fields are required");
      return;
    }

    dispatch(registerUser({ username, email, password, name }));
    console.log({ username, email, password, name });
  };

  const handleLogin = () => {
    console.log("Login");
    if (!email || !password) {
      alert("All fields are required");
      return;
    }

    dispatch(loginUser({ email, password }));
  };

  return (
    <UserLayout>
      <div className={styles.container}>
        <div className={styles.cardContainer}>
          <div className={styles.cardContainer_left}>
            <p className={styles.cardContainer_left_heading}>
              {userLoginMethod ? "Sign In" : "Sign Up"}
            </p>
            <p
              style={{
                color: authState.isError ? "red" : "green",
                marginTop: "10px",
              }}
            >
              {authState.message}
            </p>
            <div className={styles.inputContainer}>
              {!userLoginMethod && (
                <div className={styles.inputRow}>
                  <input
                    onChange={(e) => setUsername(e.target.value)}
                    type="text"
                    placeholder="username"
                    className={styles.inputField}
                    value={username}
                  />
                  <input
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    placeholder="Name"
                    className={styles.inputField}
                    value={name}
                  />
                </div>
              )}

              <input
                onChange={(e) => setEmail(e.target.value)}
                type="text"
                placeholder="email"
                className={styles.inputField}
                value={email}
              />
              <input
                onChange={(e) => setPassword(e.target.value)}
                type="text"
                placeholder="password"
                className={styles.inputField}
                value={password}
              />
              <div
                onClick={() => {
                  if (userLoginMethod) {
                    handleLogin();
                  } else {
                    handleRegister();
                  }
                }}
                className={styles.buttonWithOutline}
              >
                <p>{userLoginMethod ? "Sign In" : "Sign Up"}</p>
              </div>
            </div>
          </div>
          <div className={styles.cardContainer_right}>
            {userLoginMethod ? (
              <p>Don`t Have an Account</p>
            ) : (
              <p>Already Have an account</p>
            )}
            <div>
              <div
                onClick={() => {
                  setUserLoginMethod(!userLoginMethod);
                }}
                className={styles.buttonWithOutline}
                style={{ color: "black" }}
              >
                <p>{userLoginMethod ? "Sign Up" : "Sign In"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
}
