
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const Home = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyCookie = async () => {
      try {
        // ⚠️ Backend automatically cookie check karega
        const { data } = await axios.post(
          "http://localhost:8000/",
          {},
          { withCredentials: true }
        );
        
        console.log("Verification response:", data);
        
        const { status, user } = data;
        
        if (status) {
          setUsername(user);
          toast.success(`Hello ${user}`, {
            position: "top-right",
          });
        } else {
          navigate("/login");
        }
      } catch (error) {
        console.error("Verification error:", error);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };
    
    verifyCookie();
  }, [navigate]); // ⚠️ Only navigate dependency - cookies.token hataya

  const Logout = () => {
    // ⚠️ Backend se cookie clear karne ke liye logout endpoint call karo
    axios.post(
      "http://localhost:8000/logout",
      {},
      { withCredentials: true }
    ).catch(err => console.error("Logout error:", err));
    
    navigate("/login");
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="home_page">
        <h4>
          Welcome <span>{username}</span>
        </h4>
        <button onClick={Logout}>LOGOUT</button>
      </div>
      <ToastContainer />
    </>
  );
};

export default Home;