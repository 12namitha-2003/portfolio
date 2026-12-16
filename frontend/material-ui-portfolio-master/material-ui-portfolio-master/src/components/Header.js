import React, { useEffect, useState } from "react";
import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";
import { TypeAnimation } from "react-type-animation";
import { API_BASE_URL } from "../services/adminApi";

const Header = () => {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeContent = async () => {
      try {
      const response = await fetch(`${API_BASE_URL}/api/home/`);

        if (!response.ok) {
          throw new Error("Unable to fetch Home page content");
        }

        const data = await response.json();
        setHomeData(data);
      } catch (error) {
        console.error("Home API error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeContent();
  }, []);

  if (loading) {
    return (
      <Box className="home-section">
        <Typography className="welcome-text">Loading...</Typography>
      </Box>
    );
  }

  const welcomeText = homeData?.welcome_text || "Welcome";
  const name = homeData?.name || "Namitha A Suresh";
  const profession = homeData?.profession || "Software Developer";

  const animationText1 = homeData?.animation_text_1 || `I'm ${name}!`;
  const animationText2 =
    homeData?.animation_text_2 || `I'm a ${profession}!`;

  const backgroundImage =
    homeData?.background_image || "/developer-photo.jpg";

  return (
    <Box className="home-section">
      <div
        className="home-background-image"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(23, 43, 36, 0.35),
              rgba(23, 43, 36, 0.55)
            ),
            url("${backgroundImage}")
          `,
        }}
      />

      <Box className="home-content">
        <Typography className="welcome-text">
          {welcomeText}
        </Typography>

        <Typography variant="h2" className="home-name">
          <TypeAnimation
            key={`${animationText1}-${animationText2}`}
            sequence={[
              animationText1,
              1500,
              animationText2,
              1500,
            ]}
            speed={50}
            deletionSpeed={50}
            repeat={Infinity}
          />
        </Typography>
      </Box>
    </Box>
  );
};

export default Header;