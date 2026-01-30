import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProfileThunk } from "../../../redux/thunks/authThunk";
import { authSelector } from "../../../../../e-commerce/src/redux/selector/authSelector";


const Profile = () => {
  const dispatch = useDispatch();
  // const { users } = useSelector((state) => state.user);
   const { users } = useSelector(authSelector);

  console.log("Redux state:", users);

  useEffect(() => {
    dispatch(getProfileThunk());
  }, [dispatch]);

  // check if users object is empty
  const noUsers = !users || Object.keys(users).length === 0;

  return (
    <div style={{ maxWidth: "500px", margin: "auto", padding: "20px" }}>
      <h2>Profile</h2>

      {noUsers && <p>No users found</p>}

      {!noUsers && (
        <>
          <p>
            <b>Name:</b> {users.firstName} {users.lastName}
          </p>
          <p>
            <b>Email:</b> {users.email}
          </p>
          <p>
            <b>Country:</b> {users.country}
          </p>
          <p>
            <b>Address:</b> {users.address}
          </p>
          <p>
            <b>Image:</b>
            <br />
            {users.image && (
              <img
                src={`${process.env.REACT_APP_HOST}${users.image}`}
                alt="profile"
                style={{
                  width: "150px",
                  height: "150px",
                  objectFit: "cover",
                  marginTop: "10px",
                }}
              />
            )}
          </p>
        </>
      )}
    </div>
  );
};

export default Profile;
