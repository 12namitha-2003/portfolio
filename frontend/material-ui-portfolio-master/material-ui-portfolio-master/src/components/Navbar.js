import { API_BASE_URL } from "../services/adminApi";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import Drawer from "@material-ui/core/Drawer";
import Box from "@material-ui/core/Box";
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import ListItemText from "@material-ui/core/ListItemText";
import Divider from "@material-ui/core/Divider";

import HomeIcon from "@material-ui/icons/Home";
import PersonIcon from "@material-ui/icons/Person";
import BuildIcon from "@material-ui/icons/Build";
import DescriptionIcon from "@material-ui/icons/Description";
import WorkIcon from "@material-ui/icons/Work";
import ContactMailIcon from "@material-ui/icons/ContactMail";

import { makeStyles } from "@material-ui/core/styles";



const useStyles = makeStyles(() => ({
  drawerPaper: {
    width: 280,
    backgroundColor: "#B5C9A8",
    borderRight: "1px solid #AEB9A5",
  },

  sidebarHeader: {
    padding: "35px 20px 25px",
    textAlign: "center",
  },

  profileImage: {
    width: "170px",
    height: "170px",
    borderRadius: "50%",
    objectFit: "cover",
    objectPosition: "center 0%",
    border: "6px solid #536B45",
    padding: "4px",
    backgroundColor: "#78866B",
    display: "block",
    margin: "0 auto",
    boxShadow: "0 0 18px rgba(53, 75, 42, 0.45)",
    transition: "all 0.3s ease",

    "&:hover": {
      boxShadow: "0 0 25px rgba(53, 75, 42, 0.75)",
      transform: "scale(1.04)",
    },
  },

  divider: {
    backgroundColor: "#AEB9A5",
  },

  menuList: {
    padding: "25px 12px",
  },

  listItem: {
    borderRadius: "8px",
    marginBottom: "10px",
    padding: "12px 15px",
    color: "#172B24",

    "&:hover": {
      backgroundColor: "#DDD2C4",
    },
  },

  selected: {
    backgroundColor: "#DDD2C4 !important",

    "& .MuiListItemIcon-root": {
      color: "#172B24",
    },

    "& .MuiListItemText-primary": {
      color: "#172B24",
      fontWeight: 700,
    },
  },

  listIcon: {
    color: "#172B24",
    minWidth: "40px",
  },

  listText: {
    color: "#172B24",
  },
}));

const menuItems = [
  { listIcon: <HomeIcon />, listText: "Home", listPath: "/" },
  { listIcon: <PersonIcon />, listText: "About Me", listPath: "/about" },
  { listIcon: <BuildIcon />, listText: "What I Do", listPath: "/what-i-do" },
  { listIcon: <DescriptionIcon />, listText: "Resume", listPath: "/resume" },
  { listIcon: <WorkIcon />, listText: "Portfolio", listPath: "/portfolio" },
  { listIcon: <ContactMailIcon />, listText: "Contact", listPath: "/contact" },
];

const Navbar = () => {
  const classes = useStyles();
  const location = useLocation();

const [profileImage, setProfileImage] = useState("");
  // Fetch the latest profile photo from Django
 useEffect(() => {
  const fetchProfilePhoto = async () => {
    try {
     const response = await fetch(`${API_BASE_URL}/api/profile-photo/`);
      if (!response.ok) {
        throw new Error("Profile photo API failed");
      }

      const data = await response.json();

      console.log("Django profile photo response:", data);

      if (data.photo) {
        setProfileImage(data.photo);
      }
    } catch (error) {
      console.error("Profile photo error:", error);
    }
  };

  fetchProfilePhoto();
}, []);

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      classes={{
        paper: classes.drawerPaper,
      }}
    >
      <Box>
        {/* PROFILE PHOTO */}
        <Box className={classes.sidebarHeader}>
          <img
          src={profileImage || "/profile-photo.png"}
          alt="Profile"
          className={classes.profileImage}
          onError={(event) => {
          console.error("Backend image failed to load:", event.currentTarget.src);
  }}
/>
        </Box>

        <Divider className={classes.divider} />

        {/* NAVIGATION MENU */}
        <List className={classes.menuList}>
          {menuItems.map((item) => (
            <ListItem
              button
              key={item.listPath}
              component={Link}
              to={item.listPath}
              selected={location.pathname === item.listPath}
              classes={{
                root: classes.listItem,
                selected: classes.selected,
              }}
            >
              <ListItemIcon className={classes.listIcon}>
                {item.listIcon}
              </ListItemIcon>

              <ListItemText
                primary={item.listText}
                className={classes.listText}
              />
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default Navbar;
