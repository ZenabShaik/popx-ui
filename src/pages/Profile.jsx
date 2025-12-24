const Profile = () => {
  const user = JSON.parse(localStorage.getItem("popxUser"));

  return (
    <div className="page-wrapper">
      <div
        style={{
          width: "360px",
          height: "100vh",
          backgroundColor: "#f4f4f4",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* FULL HEIGHT ACCOUNT SETTINGS */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#ffffff",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "16px 24px",
              borderBottom: "1px solid #e5e5e5",
            }}
          >
            <h3
              style={{
                fontSize: "16px",
                fontWeight: "600",
                color: "#333",
              }}
            >
              Account Settings
            </h3>
          </div>

          {/* Profile Card */}
          <div
            style={{
              backgroundColor: "#fafafa",
              margin: "16px",
              padding: "16px",
              borderRadius: "6px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              {/* Profile Image */}
              <div style={{ position: "relative" }}>
                <img
                  src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=200&q=80"
                  alt="profile"
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />

                {/* WHITE CAMERA ICON */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "0",
                    right: "0",
                    width: "26px",
                    height: "26px",
                    backgroundColor: "#6c2bd9",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "2px solid #ffffff",
                  }}
                >
                  {/* simple white camera icon */}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="white"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M9 2L7.17 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4H16.83L15 2H9ZM12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17ZM12 9C10.34 9 9 10.34 9 12C9 13.66 10.34 15 12 15C13.66 15 15 13.66 15 12C15 10.34 13.66 9 12 9Z"/>
                  </svg>
                </div>
              </div>

              {/* Name & Email */}
              <div style={{ marginLeft: "12px" }}>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#333",
                    marginBottom: "4px",
                  }}
                >
                  {user?.fullName || "Marry Doe"}
                </p>

                <p
                  style={{
                    fontSize: "13px",
                    color: "#777",
                  }}
                >
                  {user?.email || "marry@gmail.com"}
                </p>
              </div>
            </div>

            {/* Description */}
            <p
              style={{
                marginTop: "16px",
                fontSize: "13px",
                color: "#555",
                lineHeight: "1.6",
              }}
            >
              Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
              Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
              Erat, Sed Diam
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
