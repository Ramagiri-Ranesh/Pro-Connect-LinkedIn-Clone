import { BASE_URL } from "@/config";
import {
  AcceptConnection,
  getMyConnectionRequest,
} from "@/config/redux/action/authAction";
import DashboardLayout from "@/layouts/dashboardLayout";
import UserLayout from "@/layouts/UserLayout";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./index.module.css";
import { useRouter } from "next/router";

export default function MyConnectionPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const authState = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getMyConnectionRequest({ token: localStorage.getItem("token") }));
  }, []);

  useEffect(() => {
    if (authState.connectionRequest.length != 0) {
      console.log(authState.connectionRequest);
    }
  }, [authState.connectionRequest]);

  return (
    <UserLayout>
      <DashboardLayout>
        <h1 style={{ marginBottom: "2rem" }}>My Connections</h1>
        <div
          style={{ display: "flex", flexDirection: "column", gap: "1.7rem" }}
        >
          {authState.connectionRequest.length === 0 && (
            <h3 style={{ paddingTop: "1.2rem" }}>
              No Connection Requests found
            </h3>
          )}
          {authState.connectionRequest.length !== 0 &&
            authState.connectionRequest
              .filter((connection) => connection.statusAccepted === null)
              .map((user, index) => {
                const connection = user.userId;
                return (
                  <div
                    key={index}
                    className={styles.userCard}
                    onClick={() => {
                      router.push(`view_profile/${connection.username}`);
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1.2rem",
                      }}
                    >
                      <div className={styles.profilePicture}>
                        <img
                          src={`${BASE_URL}/${connection.profilePicture}`}
                          alt="Profile"
                        />
                      </div>
                      <div className={styles.userInfo}>
                        <h3>{connection.name}</h3>
                        <p>@{connection.username}</p>
                      </div>
                      <button
                        className={styles.connectedButton}
                        onClick={(e) => {
                          e.stopPropagation();
                          dispatch(
                            AcceptConnection({
                              connection_id: user._id,
                              token: localStorage.getItem("token"),
                              action_type: "accept",
                            })
                          ).then(() => {
                            dispatch(
                              getMyConnectionRequest({
                                token: localStorage.getItem("token"),
                              })
                            );
                          });
                        }}
                      >
                        Accept
                      </button>
                    </div>
                  </div>
                );
              })}
          <h3>My Network</h3>
          {authState.connectionRequest
            .filter((connection) => connection.statusAccepted === true)
            .map((user, index) => {
              const connection = user.userId;
              return (
                <div
                  key={index}
                  className={styles.userCard}
                  onClick={() => {
                    router.push(`view_profile/${connection.username}`);
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1.2rem",
                    }}
                  >
                    <div className={styles.profilePicture}>
                      <img
                        src={`${BASE_URL}/${connection.profilePicture}`}
                        alt="Profile"
                      />
                    </div>
                    <div className={styles.userInfo}>
                      <h3>{connection.name}</h3>
                      <p>@{connection.username}</p>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </DashboardLayout>
    </UserLayout>
  );
}
