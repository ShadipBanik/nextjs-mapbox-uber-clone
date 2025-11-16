import React from "react";

const Login = () => {
  return (
    <div className="flex flex-col h-screen bg-gray-100 p-2">
      <img
        src="/uber-logo.png"
        className="h-20 w-auto object-contain self-start"
      />
      <div className="p-2">
        <div className="text-4xl text-gray-500 pt-4">
          Log in to access your account
        </div>
        <img src="https://tb-static.uber.com/prod/udam-assets/850e6b6d-a29e-4960-bcab-46de99547d24.svg" className="" />
        <button className="w-full bg-black text-xl text-white self-center py-4 mt-8">
          Sign in with Google{" "}
        </button>
      </div>
    </div>
  );
};

export default Login;
