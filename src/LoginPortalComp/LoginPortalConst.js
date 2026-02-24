import { useNavigate } from "react-router-dom";

export const loggedUserInfo = {
  MYNAME: "Chandan Tiwari",
  USERNAME: "chandan@gmail.com",
  PASSWORD: "12345678",
};

export const useCustomNavigate = () => {
  const navigate = useNavigate();
  const handleLoginSuccess = () => {
    navigate('/CollegeDetails', {
      replace: true, 
      state: { loggedUserName: loggedUserInfo?.MYNAME ?? 'MYNAME' } 
    });
  };
  return { handleLoginSuccess };
};

export const signUpAlert = (setState) => () => {
  setState((prev) => ({ ...prev, open: !prev.open }));
};

export const handleClose = (setState) => (event, reason) => {
  if (reason !== "clickaway") {
    setState((prev) => ({ ...prev, open: false }));
  }
};

export const handleLoginClick = (setState) => () => {
  setState((prev) => ({ ...prev, open: false, showForm: !prev.showForm }));
};