
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { API_BASE_URL } from "../services/adminApi";

import Drawer from "@material-ui/core/Drawer";
import Box from "@material-ui/core/Box";
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import ListItemText from "@material-ui/core/ListItemText";
import Divider from "@material-ui/core/Divider";
import IconButton from "@material-ui/core/IconButton";
import useMediaQuery from "@material-ui/core/useMediaQuery";

import MenuIcon from "@material-ui/icons/Menu";
import HomeIcon from "@material-ui/icons/Home";
import PersonIcon from "@material-ui/icons/Person";
import BuildIcon from "@material-ui/icons/Build";
import DescriptionIcon from "@material-ui/icons/Description";
import WorkIcon from "@material-ui/icons/Work";
import ContactMailIcon from "@material-ui/icons/ContactMail";

import { makeStyles } from "@material-ui/core/styles";

const FALLBACK_PROFILE_IMAGE =
  "https://res.cloudinary.com/ku7lzsij/image/upload/f_auto,q_auto,w_400/v1797508801/media/profile/profile-photo_rAVzVq2.png";

function optimizeImageUrl(url) {
  if (!url) return FALLBACK_PROFILE_IMAGE;

  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", "/upload/f_auto,q_auto,w_400/");
  }

  return url;
}

const useStyles = makeStyles((theme) => ({
  drawerPaper: {
    width: 280,
    backgroundColor: "#B5C9A8",
    borderRight: "1px solid #AEB9A5",
  },

  menuButton: {
    display: "none",
    position: "fixed",
    top: 15,
    left: 15,
    zIndex: theme.zIndex.drawer + 1,
    backgroundColor: "#C5CDBB",
    color: "#172B24",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",

    "&:hover": {
      backgroundColor: "#AEB9A5",
    },

    [theme.breakpoints.down("sm")]: {
      display: "flex",
    },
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
    transition: "box-shadow 0.3s ease",

    "&:hover": {
      boxShadow: "0 0 25px rgba(53, 75, 42, 0.75)",
    },

    [theme.breakpoints.down("sm")]: {
      width: "135px",
      height: "135px",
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

  const isMobile = useMediaQuery("(max-width: 960px)");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [profileImage, setProfileImage] = useState(
    FALLBACK_PROFILE_IMAGE
  );

  useEffect(() => {
    let cancelled = false;

    const fetchProfilePhoto = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/profile-photo/`
        );

        if (!response.ok) {
          throw new Error("Profile photo API failed");
        }

        const data = await response.json();

        if (!cancelled && data.photo) {
          setProfileImage(optimizeImageUrl(data.photo));
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Profile photo error:", error);
        }
      }
    };

    fetchProfilePhoto();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleMenuClose = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {isMobile && (
        <IconButton
          className={classes.menuButton}
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
        >
          <MenuIcon />
        </IconButton>
      )}

      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        anchor="left"
        open={!isMobile || mobileOpen}
        onClose={handleMenuClose}
        classes={{
          paper: classes.drawerPaper,
        }}
        ModalProps={{
          keepMounted: true,
        }}
      >
        <Box>
          <Box className={classes.sidebarHeader}>
            <img
              src={profileImage}
              alt="Profile"
              className={classes.profileImage}
              loading="eager"
              decoding="async"
              onError={() => {
                setProfileImage(FALLBACK_PROFILE_IMAGE);
              }}
            />
          </Box>

          <Divider className={classes.divider} />

          <List className={classes.menuList}>
            {menuItems.map((item) => (
              <ListItem
                button
                key={item.listPath}
                component={Link}
                to={item.listPath}
                selected={location.pathname === item.listPath}
                onClick={handleMenuClose}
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
    </>
  );
};

export default Navbar;
