import React from "react";

import { Box, Typography } from "@mui/material";

import CoursesDetailsSlider from "../TabsContent/AboutUsComp/CoursesCompo/CoursesDetailsSlide";

import ActivitiesAndFuncSlider from "../TabsContent/AboutUsComp/ActiveFunctionImg/ActivitiesAndFuncSlide";

import WebsiteBottomBock from "../TabsContent/AboutUsComp/WebsiteBottomBock";

import CollegePlacementSliderIt from "../TabsContent/AboutUsComp/Placement/CollegePlacementSlideIt";

import CollegePlacementSliderNonit from "../TabsContent/AboutUsComp/Placement/CollegePlacementSlideNonIt";

const AboutUs = () => {
  return (
    <Box sx={{ margin: "10px", overflowX: "hidden" }}>
      <Box sx={{ textAlign: "start", p: 4 }}>
        <Typography variant="h2" sx={{ textAlign: "center" }}>
          Best Engineering College in Punjab
        </Typography>
        <Typography variant="h4" sx={{ margin: "10px", textAlign: "center" }}>
          Indo Global College, Mohali, Abhipur
        </Typography>
      </Box>

      <Box sx={{ ml: "10px" }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", fontSize: "18px", color: "#da384c" }}
        >
          Excellence in Technical Education and Research
        </Typography>
        <Typography sx={{ mb: "10px" }}>
          Established in 2003, Indo Global College of Engineering has grown to
          become one of the most reputable engineering institutions in Punjab.
          Located in the picturesque surroundings of Mohali, Abhipur, the
          college provides a serene and conducive environment for academic
          pursuits. Our college is committed to fostering an atmosphere of
          innovation, creativity, and excellence. We offer a diverse range of
          undergraduate and postgraduate programs in engineering, management,
          and technology, designed to equip students with the skills and
          knowledge required to excel in their chosen fields.
        </Typography>

        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", fontSize: "18px", color: "#da384c" }}
        >
          State-of-the-Art Infrastructure
        </Typography>
        <Typography sx={{ mb: "10px" }}>
          Indo Global College boasts modern infrastructure, including
          well-equipped laboratories, advanced research facilities, and smart
          classrooms that provide a cutting-edge learning experience.
        </Typography>
      </Box>

      <CoursesDetailsSlider />
      <ActivitiesAndFuncSlider />
      <CollegePlacementSliderIt />
      <CollegePlacementSliderNonit />
      <WebsiteBottomBock />
    </Box>
  );
};

export default AboutUs;
