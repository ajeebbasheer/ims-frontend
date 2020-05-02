import jwtDecode from "jwt-decode";

function getJWT() {
  try {
    return localStorage.getItem("token");
  } catch (error) {
    return null;
  }
}

function getUser() {
  try {
    const jwt = localStorage.getItem("token");
    return jwtDecode(jwt);
  } catch (error) {
    return null;
  }
}

function setJWT(token) {
  try {
    return localStorage.setItem("token", token);
  } catch (error) {
    return null;
  }
}

function removeJWT() {
  try {
    localStorage.removeItem("token");
  } catch (error) {
    return null;
  }
}

export default {
  getJWT,
  setJWT,
  removeJWT,
  getUser,
};
