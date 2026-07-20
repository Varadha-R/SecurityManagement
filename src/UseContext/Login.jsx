import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeName } from "../Redux/userSlice";


const Login = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  const handleSubmit = () => {
    dispatch(changeName());
  };

  return (
    <div>
      <button onClick={handleSubmit}>Name Change</button>
      <h1>Welcome {user.name}</h1>
      
    </div>
  );
};

export default Login;
