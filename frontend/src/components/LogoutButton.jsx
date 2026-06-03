import {
 Button
}
from "@mui/material";

import {
 useNavigate
}
from "react-router-dom";

import {
 useAuth
}
from "../context/AuthContext";

const LogoutButton =
() => {

 const navigate =
 useNavigate();

 const {logout} =
 useAuth();

 const handleLogout =
 () => {

   logout();

   navigate("/");

 };

 return (

 <Button
  color="error"
  variant="outlined"
  onClick={
   handleLogout
  }
 >

 Logout

 </Button>

 );

};

export default LogoutButton;