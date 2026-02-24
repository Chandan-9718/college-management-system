import React from "react"; 
import {
  Box,
  Typography,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
} from "@mui/material"; 
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css"; 
import Image1 from "./CouresImg/Bba.jpg"; 
import Image2 from "./CouresImg/Bca.jpeg";
import Image3 from "./CouresImg/Mba.jpg";
import Image4 from "./CouresImg/Ot.jpg";
import Image5 from "./CouresImg/Mls.jpg";
import Image6 from "./CouresImg/Btechcs.jpg";
import Image7 from "./CouresImg/BtechCi.png";
import Image8 from "./CouresImg/BtechM.jpg";
import Image9 from "./CouresImg/Dip.jpg";
import Image10 from "./CouresImg/Arch.webp";
const CoursesDetailsSlider = () => {
  const cardData = [
    {
      title: "BBA",
      content:
        "A Bachelor of Business Administration equips students with core business skills...",
      image: Image1,
    },
    {
      title: "BCA",
      content:
        "A Bachelor of Computer Applications focuses on software development...",
      image: Image2,
    },
    {
      title: "MBA",
      content:
        "A Master of Business Administration develops advanced management...",
      image: Image3,
    },
    {
      title: "OTT",
      content:
        "Operation Theater training focuses on surgical techniques, patient care...",
      image: Image4,
    },
    {
      title: "MLS",
      content:
        "Medical Laboratory Science professionals in diagnostic testing, lab and medical...",
      image: Image5,
    },
    {
      title: "B.Tech (CS)",
      content:
        "A Bachelor of Technology in Computer Science provides in-depth knowledge...",
      image: Image6,
    },
    {
      title: "B.Tech (Civil)",
      content:
        "A Bachelor of Technology in Civil Engineering focuses on infrastructure...",
      image: Image7,
    },
    {
      title: "B.Tech (Mechanical)",
      content:
        "Bachelor of Technology in Mechanical Engineering covers principles...",
      image: Image8,
    },
    {
      title: "Diploma",
      content:
        "A Diploma in Engineering provides foundational knowledge and practical...",
      image: Image9,
    },
    {
      title: "B.Archi",
      content:
        "A Bachelor of Architecture program focuses on architectural design, building...",
      image: Image10,
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000, 
    slidesToShow: 4, 
    slidesToScroll: 1, 
    autoplay: true,
    autoplaySpeed: 100, 
    arrows: false, 
  };

  return (
    <Box>
      <Typography
        variant="h5"
        sx={{
          fontWeight: "bold",
          color: "#da384c",
          textAlign: "center",
          mt: "20px",
        }}
      >
        Courses Details
      </Typography>
      <Typography sx={{ fontWeight: "bold", mb: 2 }}>
        Indo Global College offers a comprehensive range of undergraduate and
        postgraduate courses designed to meet the needs of today’s industry.
      </Typography>

      <Slider {...settings}>
        {cardData.map((card, index) => (
          <Card
            key={index}
            sx={{
              mb: "15px",
              height: "250px",
              maxWidth: "335px",
              padding: "10px",
              bgcolor: "white",
            }}
          >
            <CardActionArea>
              <CardMedia
                component="img"
                height="170px"
                image={card.image}
                alt={card.title}
                sx={{
                  backgroundColor: "#fff", 
                  borderRadius: "5px", 
                  boxShadow:
                    "0px 4px 8px rgba(255, 255, 255, 0.4), 0px 6px 20px rgba(255, 255, 255, 0.3)",
                  objectFit: "fill",
                  transition: "transform 0.1s", 
                  "&:hover": { transform: "scale(1.04)" }, 
                }}
              />
              <CardContent sx={{ p: "0px", ml: "10px" }}>
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  {card.title} 
                </Typography>
                <Typography
                  color="text.secondary"
                  sx={{
                    color: "gray",
                    opacity: "0.7",
                    fontSize: "16px",
                    p: "0px",
                  }}
                >
                  {card.content} 
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Slider>
    </Box>
  );
};
export default CoursesDetailsSlider;