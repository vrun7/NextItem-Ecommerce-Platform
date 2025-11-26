import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const GoogleSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const token = params.get("token");
    const user = params.get("user");

    if (token && user) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", user);

      navigate("/");
    } else {
      navigate("/login");
    }
  }, []);

  return (
    <div className="h-screen flex items-center justify-center text-xl">
      Logging you in...
    </div>
  );
};

export default GoogleSuccess;
