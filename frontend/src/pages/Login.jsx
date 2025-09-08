import React, { useState } from "react";
import logo from "../assets/logo.png";
import google from "../assets/google.jpg";
import { FaRegEye } from "react-icons/fa6";
import { IoMdEye } from "react-icons/io";
import { useNavigate } from "react-router-dom";

function Login() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  return (
    <div className="bg-[#dddbdb] w-[100vw] h-[100vh] flex items-center justify-center gap-3 ">
      <form className="w-[90%] md:w-200 h-150 bg-[white] shadow-xl rounded-2xl flex ">
        {/* left div */}
        <div className="md:w-[50%] w-[100%] h-[100%] flex flex-col items-center justify-center gap-3 ">
          <div>
            <h1 className="font-semibold text-[black] text-2xl ">
              Welcome Back
            </h1>
            <h2 className="text-[#999797] text-[18px] ">Login your account</h2>
          </div>

          <div className="flex flex-col gap-1 w-[80%] items-start justify-center px-3 ">
            <label htmlFor="email" className="font-semibold ">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="border-1 w-[100%] h-[35px] border-[#e7e6e6] text-[15px] px-[20px] "
              placeholder="Your email"
            />
          </div>
          <div className="flex flex-col gap-1 w-[80%] items-start justify-center px-3 relative">
            <label htmlFor="password" className="font-semibold ">
              Password
            </label>
            <input
              id="password"
              type={show ? "text" : "password"}
              className="border-1 w-[100%] h-[35px] border-[#e7e6e6] text-[15px] px-[20px] "
              placeholder="Your Password"
            />
            {!show ? (
              <FaRegEye
                className="absolute w-[20px] h-[20px] cursor-pointer right-[5%] bottom-[10%] "
                onClick={() => setShow((prev) => !prev)}
              />
            ) : (
              <IoMdEye
                className="absolute w-[20px] h-[20px] cursor-pointer right-[5%] bottom-[10%] "
                onClick={() => setShow((prev) => !prev)}
              />
            )}
          </div>

          {/* role */}

          <button className="w-[80%] h-[40px] bg-black text-white cursor-pointer flex items-center justify-center rounded-[5px] ">
            Login
          </button>
          <span className="text-[13px] cursor-pointer text-[#585757] ">
            Forget Password
          </span>
          <div className="w-[80%] flex items-center gap-2 ">
            <div className="w-[25%] h-[0.5px] bg-[#c4c4c4] "></div>
            <div className="w-[50%] txt-[15px] text-[#6f6f6f] flex items-center justify-center ">
              Or continue
            </div>
            <div className="w-[25%] h-[0.5px] bg-[#c4c4c4] "></div>
          </div>
          <div className="w-[80%] h-[40px] border-1 border-black rounded-[5px] flex items-center justify-center ">
            <img src={google} className="w-[25px] text-gray-500 " alt="" />
            <span className="text-[18px]  ">oogle</span>
          </div>
          <div className="text-[#6f6f6f]">
            Don't have Account?
            <span
              className="underline underline-offset-1 text-black cursor-pointer "
              onClick={() => navigate("/signup")}
            >
              Signup
            </span>
          </div>
        </div>
        {/* rigt div */}
        <div className="w-[50%] h-[100%] rounded-r-2xl bg-[#07132A] md:flex items-center justify-center flex-col hidden ">
          <img src={logo} alt="logo" className="w-90 shadow-2xl" />
        </div>
      </form>
    </div>
  );
}

export default Login;
