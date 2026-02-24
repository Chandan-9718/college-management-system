import React, { useState } from "react";

import {
  Box,
  Paper,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Snackbar,
  Alert,
} from "@mui/material";

import { Visibility, VisibilityOff } from "@mui/icons-material";

import { initialState } from "./LoginBoxComp/LoginBoxConst";

const LoginBox = ({ handleLoginClick, handleLoginSuccess, loggedUserInfo }) => {
  const [state, setState] = useState(initialState);

  const handleSubmit = (e) => {
    e.preventDefault(); 
    const { userName, password } = state.loginInfo;
  
    if (userName === loggedUserInfo?.USERNAME && password === loggedUserInfo?.PASSWORD) {
      handleLoginSuccess();
      setState((prev) => ({
        ...prev,
        open: true,
        message: "Login Successful",
        severity: "success",
      }));
    } else {
      
      setState((prev) => ({
        ...prev,
        open: true,
        message: "Invalid username or password",
        severity: "error",
      }));
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setState((prev) => ({
      ...prev,
      loginInfo: { ...prev.loginInfo, [name]: value },
    }));
  };

  const togglePasswordVisibility = () => {
    setState((prev) => ({ ...prev, showPassword: !prev.showPassword }));
  };

  const handleClose = () => {
    setState((prev) => ({ ...prev, open: false }));
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Paper
        elevation={11}
        sx={{
          padding: "18px",
          height: "230px",
          width: "300px",
          display: "flex",
          flexDirection: "column",
          mt: "298px",
          backgroundColor: "white",
          boxShadow:
            "0 4px 8px rgba(0, 0, 0, 0.1), 0 6px 20px rgba(0, 0, 0, 0.1)",
        }}
      >
        <TextField
          label="Username"
          required
          variant="outlined"
          sx={{ mb: 2 }}
          name="userName"
          value={state.loginInfo.userName}
          onChange={handleInputChange}
        />
        <TextField
          id="outlined-password-input"
          required
          autoComplete="current-password"
          label="Password"
          variant="outlined"
          type={state.showPassword ? "text" : "password"}
          sx={{ mb: 2 }}
          name="password"
          value={state.loginInfo.password}
          onChange={handleInputChange}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={togglePasswordVisibility}>
                  {state.showPassword ? <Visibility /> : <VisibilityOff /> }
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Button
            variant="contained"
            color="secondary"
            onClick={handleLoginClick}
          >
            Cancel
          </Button>
          <Button variant="contained" color="primary" type="submit">
            Submit
          </Button>
        </Box>
      </Paper>
      <Snackbar
        open={state.open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleClose}
          severity={state.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {state.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default LoginBox;