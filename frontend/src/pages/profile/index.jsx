import DashboardLayout from "@/layouts/dashboardLayout";
import UserLayout from "@/layouts/UserLayout";
import React, { use, useEffect, useState } from "react";
import styles from "./index.module.css";
import { BASE_URL, clientServer } from "@/config";
import { useDispatch, useSelector } from "react-redux";
import { getAboutUser } from "@/config/redux/action/authAction";
import { useRouter } from "next/router";
import { getAllPost } from "@/config/redux/action/postAction";

export default function ProfilePage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const authState = useSelector((state) => state.auth);
  const postState = useSelector((state) => state.posts);

  const [userProfile, setUserProfile] = useState(null);
  const [isModelOpen, setIsModelOpen] = useState(false);
  //   const [companyName, setCompanyName] = useState();
  //   const [position, setPosition] = useState();
  //   const [years, setYears] = useState();
  const [inputData, setInputData] = useState({
    company: "",
    position: "",
    years: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputData({ ...inputData, [name]: value });
  };

  const [userPost, setUserPost] = useState([]);

  useEffect(() => {
    dispatch(getAboutUser({ token: localStorage.getItem("token") }));
    dispatch(getAllPost());
  }, [dispatch]);

  useEffect(() => {
    if (authState.user && postState.posts.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUserProfile(authState.user);

      const post = postState.posts.filter(
        (post) => post.userId?.username === authState.user.userId?.username
      );

      setUserPost(post);
    }
  }, [authState.user, postState.posts]);

  const updateProfilePicture = async (file) => {
    const formData = new FormData();
    formData.append("profile_picture", file);
    formData.append("token", localStorage.getItem("token"));

    const response = await clientServer.post(
      "/update_profile_picture",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    dispatch(getAboutUser({ token: localStorage.getItem("token") }));
  };

  const updateProfileData = async () => {
    const request = await clientServer.post("/user_update", {
      token: localStorage.getItem("token"),
      name: userProfile.userId.name,
    });

    if (!userProfile) return;

    const response = await clientServer.post("/update_profile_data", {
      token: localStorage.getItem("token"),
      bio: userProfile.bio ?? "No Bio Found",
      currentPost: userProfile.currentPost ?? "",
      pastWork: userProfile.pastWork ?? [],
      eduction: userProfile.eduction ?? "",
    });

    dispatch(getAboutUser({ token: localStorage.getItem("token") }));
  };

  // 🚨 CRITICAL GUARD
  if (!userProfile || !userProfile.userId) {
    return (
      <UserLayout>
        <DashboardLayout>
          <p>Loading profile...</p>
        </DashboardLayout>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <DashboardLayout>
        {authState.user && userProfile.userId.name && (
          <div className={styles.container}>
            <div className={styles.backdropContainer}>
              <label
                className={styles.backdrop_overlay}
                htmlFor="profilePictureUpload"
              >
                <p>Edit</p>
              </label>
              <input
                onChange={(e) => {
                  updateProfilePicture(e.target.files[0]);
                }}
                type="file"
                name=""
                id="profilePictureUpload"
                hidden
              />
              <img
                src={`${BASE_URL}/${userProfile.userId.profilePicture}`}
                alt=""
                className={styles.backdrop}
              />
            </div>

            <div className={styles.profileContainer_details}>
              <div style={{ display: "flex", gap: "0.7rem" }}>
                <div style={{ flex: "0.8" }}>
                  <div
                    style={{
                      display: "flex",
                      width: "fit-content",
                      alignItems: "center",
                      gap: "1.2rem",
                    }}
                  >
                    {/* <h2>{userProfile.userId.name}</h2> */}
                    <input
                      type="text"
                      className={styles.nameEdit}
                      value={userProfile.userId.name}
                      onChange={(e) => {
                        setUserProfile({
                          ...userProfile,
                          userId: {
                            ...userProfile.userId,
                            name: e.target.value,
                          },
                        });
                      }}
                    />
                    <p style={{ color: "gray" }}>
                      @{userProfile.userId.username}
                    </p>
                  </div>

                  {/* <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.2rem",
                  }}
                ></div> */}

                  <div>
                    {/* <p>{userProfile?.bio ?? "No bio added yet"}</p> */}
                    <textarea
                      name=""
                      id=""
                      value={userProfile?.bio ?? "No bio added yet"}
                      onChange={(e) => {
                        setUserProfile({ ...userProfile, bio: e.target.value });
                      }}
                      rows={Math.max(3, Math.ceil(userProfile.bio.length / 80))}
                      style={{ width: "100%" }}
                    ></textarea>
                  </div>
                </div>
                <div style={{ flex: "0.2" }}>
                  <h3>Recent Activity</h3>
                  {userPost.map((post) => {
                    return (
                      <div key={post._id} className={styles.postCard}>
                        <div className={styles.card}>
                          <div className={styles.cardProfile_container}>
                            {post.media !== "" ? (
                              <img
                                src={`${BASE_URL}/${post.media}`}
                                alt="Image"
                              ></img>
                            ) : (
                              <div
                                style={{ width: "3.4rem", height: "3.4rem" }}
                              ></div>
                            )}
                          </div>
                          <p>{post.body}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className={styles.workHistory}>
              <h4>Work History</h4>
              <div className={styles.workHistoryContainer}>
                {userProfile.pastWork.map((work, index) => {
                  return (
                    <div key={index} className={styles.workHistoryCard}>
                      <p className={styles.workHistoryCardPara}>
                        {work.company} - {work.position}
                      </p>
                      <p>{work.years}</p>
                    </div>
                  );
                })}

                <button
                  className={styles.addWorkBtn}
                  onClick={() => {
                    setIsModelOpen(true);
                  }}
                >
                  Add Work
                </button>
              </div>
            </div>

            {userProfile != authState.user && (
              <div
                className={styles.connectBtn}
                onClick={(e) => {
                  updateProfileData();
                }}
              >
                Update Profile
              </div>
            )}
          </div>
        )}

        {isModelOpen && (
          <div
            onClick={() => {
              setIsModelOpen(false);
            }}
            className={styles.commentsContainer}
          >
            <div
              onClick={(e) => {
                e.stopPropagation();
              }}
              className={styles.allCommentsContainer}
            >
              <input
                onChange={handleInputChange}
                name="company"
                type="text"
                placeholder="Enter company"
                className={styles.inputField}
              />
              <input
                onChange={handleInputChange}
                name="position"
                type="text"
                placeholder="Enter position"
                className={styles.inputField}
              />
              <input
                onChange={handleInputChange}
                name="years"
                type="number"
                placeholder="Enter years"
                className={styles.inputField}
              />
              <div
                className={styles.connectBtn}
                onClick={(e) => {
                  setUserProfile({
                    ...userProfile,
                    pastWork: [...userProfile.pastWork, inputData],
                  });
                  setIsModelOpen(false);
                }}
              >
                Add Work
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </UserLayout>
  );
}
