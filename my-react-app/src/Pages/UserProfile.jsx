import { useEffect, useState } from "react";

function UserProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get user info from localStorage (or fetch from backend if you store more info)
    const email = localStorage.getItem("userEmail");
    const name = localStorage.getItem("userName");
    const role = localStorage.getItem("role");
    setUser({ email, name, role });
  }, []);

  if (!user) return null;

  return (
    <div style={{padding: 24, maxWidth: 400, margin: "40px auto", border: "1px solid #ddd", borderRadius: 8}}>
      <h2>User Profile</h2>
      <p><b>Name:</b> {user.name || "-"}</p>
      <p><b>Email:</b> {user.email || "-"}</p>
      <p><b>Role:</b> {user.role || "user"}</p>
    </div>
  );
}

export default UserProfile;
