import  React, { useEffect }  from "react";
import { Link, useLocation } from "react-router-dom";
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Drawer from '@mui/material/Drawer';
import Needle from '../needle.png'
import Typography from '@mui/material/Typography'
import { Box } from "@mui/material";


export default function Navbar(props) {
  
  const { drawerWidth } = props;

  const location = useLocation()

  useEffect(() => {
    // console.log(location.pathname);
  }, [location])

  return (
    <>
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      <Box sx={{display:"flex",alignItems:"center"}}>
        <img src={Needle} alt="logo" width="auto" height="50px"/>
        <Typography variant="h5" sx={{  fontFamily: '"Playwrite DE SAS", cursive',  fontWeight: 600 }} color="initial">The Stitch</Typography>
      </Box>
      <List>
        <ListItem button={"true"} component={Link} className={`${location.pathname === "/" ? "active" : ""}`} to="/">
          <ListItemText primary="Dashboard" primaryTypographyProps={{ sx: { color: "black", "&:hover": { color: "grey" } }}}/>
        </ListItem>
        <ListItem button={"true"} component={Link} className={`${location.pathname === "/customers" ? "active" : ""}`} to="/customers">
          <ListItemText primary="Customers" primaryTypographyProps={{ sx: { color: "black", "&:hover": { color: "grey" } }}}/>
        </ListItem>
        <ListItem button={"true"} component={Link} className={`${location.pathname === "/fabrics" ? "active" : ""}`} to="/fabrics">
          <ListItemText primary="Fabrics" primaryTypographyProps={{ sx: { color: "black", "&:hover": { color: "grey" } }}} />
        </ListItem>
        <ListItem button={"true"} component={Link} className={`${location.pathname === "/prices" ? "active" : ""}`} to="/prices">
          <ListItemText primary="Categories" primaryTypographyProps={{ sx: { color: "black", "&:hover": { color: "grey" } }}} />
        </ListItem>
        <ListItem button={"true"} component={Link} className={`${location.pathname === "/orders" ? "active" : ""}`} to="/orders">
          <ListItemText primary="Orders" primaryTypographyProps={{ sx: { color: "black", "&:hover": { color: "grey" } }}} />
        </ListItem>
      </List>
    </Drawer>
    </>
  );
}
