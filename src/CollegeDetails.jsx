import React, { useState } from "react";
 
import {
  AppBar,
  Tabs,
  Tab,
  Box,
  Toolbar,
  IconButton,
  Typography,
} from "@mui/material";

import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";

import AboutUs from "./CollegeComponents/Tabs/AboutUs";
import StudentInformation from "./CollegeComponents/Tabs/StudentInformation";
import FacultyInformation from "./CollegeComponents/Tabs/FacultiesInformation";
import Courses from "./CollegeComponents/Tabs/Courses";
import Other from "./CollegeComponents/Tabs/Other";

import logo from "./CollegeComponents/IgcLogo.jpg"; 
import { useLocation } from "react-router-dom";

const CollegeDetails = () => {
  const [value, setValue] = useState(0);
 
  const location = useLocation();

  const MYNAME = location?.state?.loggedUserName ?? "MYNAME";

  const tabData = [
    { label: "About Us", component: <AboutUs /> },
    { label: "Student Information", component: <StudentInformation /> },
    { label: "Faculty Information", component: <FacultyInformation /> },
    { label: "Courses", component: <Courses /> },
    { label: "Others", component: <Other /> },
  ];

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box>
      <AppBar
        color="default"
        sx={{ backgroundColor: "white", padding: "0px 1px" }}
      >
        <Toolbar position="sticky" top="0px">
          <Box sx={{ display: "flex", alignItems: "center", p: 1 }}>
            <img
              src={logo}
              alt="Logo"
              style={{ width: 50, height: 50, borderRadius: "50%" }}
            />
            <Typography
              variant="h6"
              sx={{ marginLeft: "5px", fontWeight: "bold" }}
            >
              Indo Global College
            </Typography>
          </Box>
          <Box sx={{ flexGrow: 2 }}>
            <Tabs
              value={value}
              onChange={handleChange}
              centered
              TabIndicatorProps={{
                style: {
                  backgroundColor: "green",
                  height: "3px",
                  borderRadius: "3px",
                  marginBottom: "8px",
                },
              }}
              sx={{
                minHeight: "auto",
                "& .MuiTabs-flexContainer": {
                  justifyContent: "center",
                  gap: "40px",
                },
              }}
            >
              {tabData.map((tab, index) => (
                <Tab
                  key={index}
                  label={tab.label}
                  sx={{
                    textTransform: "none",
                    minWidth: "auto",
                    padding: "0px",
                    color: value === index ? "green" : "black",
                    fontSize: "1.2rem", 
                    "&.Mui-selected": {
                      color: "green",
                    },
                  }}
                />
              ))}
            </Tabs>
          </Box>
          <Box sx={{ height: "30px", display: "flex", alignItems: "center" }}>
            <IconButton sx={{ p: "0px" }}>
              <AccountCircleOutlinedIcon />
            </IconButton>
            <Typography
              variant="h8" 
              sx={{ marginLeft: "2px", fontWeight: "bold" }}
            >
              {MYNAME} 
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>
      <Box sx={{ mt: "50px" }}>{tabData[value].component}</Box>
    </Box>
  );
};
export default CollegeDetails;