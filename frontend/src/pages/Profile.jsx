import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/auth/me", {
          withCredentials: true,
        });
        setUser(res.data);
      } catch (error) {
        navigate("/login");
      }
    };

    fetchUser(); // ✅ call it here
  }, []);

  const handleLogout = async ()=>{
    console.log("Logging out...");
     try {
      await axios.post(
        "http://localhost:3000/api/auth/logout",        {},
        { withCredentials: true }
      );
      navigate("/login"
      )
     } catch (error) {
      console.log(error);
     }
  }



  if(!user) {
    return <div>Loading .....</div>
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-2">Welcome to the platform 👋</h1>

        <p className="text-gray-600 mb-6">
          We’re excited to have you here. Your account has been successfully set
          up and you’re ready to explore.
        </p>

        <div className="border rounded-lg p-4 bg-gray-50">
          <div className="mb-3">
            <p className="text-sm text-gray-500">Username</p>
            <p className="text-lg font-semibold">{user.username}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-lg font-semibold">{user.email}</p>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          This is your personal dashboard. More features will be unlocked as you
          continue.
        </div>
        <button
          onClick={handleLogout}
          className="mt-6 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
