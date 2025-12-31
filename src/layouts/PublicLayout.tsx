import { useAuth } from "@/context/AuthContext";
import { Outlet, useNavigate } from "react-router-dom";

const PublicLayout = () => {
  const {user}= useAuth();
  const navigate = useNavigate();
  
  if(user?.role){
    if(user.role === "admin"){
       navigate("/admin")
    }
    else if(user.role === "shop"){
       navigate("/shop")
    }
   
  }
  return (
    <div className="flex flex-col h-screen">
      <Outlet />
    </div>
  );
};

export default PublicLayout;
