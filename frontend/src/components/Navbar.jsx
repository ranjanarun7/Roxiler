import {
 AppBar,

 Toolbar,

 Button

}
from "@mui/material";

import {
 Link
}
from "react-router-dom";

import {
 useAuth
}
from "../context/AuthContext";

import LogoutButton from "./LogoutButton";

const Navbar =
() => {

 const {user} = useAuth();

 const links = [];

 if (user?.role === "ADMIN") {
  links.push(
   { label: "Dashboard", to: "/admin" }
  );
 }

 if (user?.role === "USER") {
  links.push(
   { label: "Stores", to: "/stores" },
   { label: "My Ratings", to: "/my-ratings" },
   { label: "Password", to: "/change-password" }
  );
 }

 if (user?.role === "STORE_OWNER") {
  links.push(
   { label: "Dashboard", to: "/owner" },
   { label: "Password", to: "/change-password" }
  );
 }

 return (

 <AppBar
  position="sticky"
  elevation={0}
  sx={{
   background:
   "linear-gradient(135deg, rgba(12,16,32,.96), rgba(32,42,76,.96))",
   backdropFilter: "blur(12px)"
  }}
 >

 <Toolbar
  sx={{
   display: "flex",
   gap: 1,
   flexWrap: "wrap",
   justifyContent: "space-between"
  }}
 >

 <Button
  color="inherit"
  component={Link}
  to={user?.role === "ADMIN" ? "/admin" : user?.role === "STORE_OWNER" ? "/owner" : "/stores"}
  sx={{fontWeight:700}}
 >

 Ratings Portal

 </Button>

 <div style={{display:"flex", gap:8, flexWrap:"wrap", alignItems:"center"}}>
  {links.map((item) => (
   <Button key={item.to} color="inherit" component={Link} to={item.to}>
    {item.label}
   </Button>
  ))}
  <LogoutButton />
 </div>

 </Toolbar>

 </AppBar>

 );

};

export default Navbar;