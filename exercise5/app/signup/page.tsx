"use client";

import { signup } from "@/server/user";
import { redirect } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

const SignUp = () => {
  const [error, setError] = useState("");
  const { register, handleSubmit } = useForm();
  const onSubmit = async (data: any) => {
    // signup("john doe", data.email, data.password)
    //   .then(() => {
    //     alert("user created successfully");
    //   })
    //   .catch((error) => {
    //     setError(error.message);
    //   });
   
       await signup( data.email, data.password)
       redirect('/signin')
       
  
 
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen ">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <div className="max-w-sm mx-auto space-y-6">
          {/* <input
            type="name"
            className="w-full px-3 py-2 rounded-lg border border-gray-300 outline-none"
            placeholder="enter your name..."
            {...register("name", { required: true })}
          /> */}
          <input
            type="password"
            className="w-full px-3 py-2 rounded-lg border border-gray-300 outline-none"
            placeholder="enter your password..."
            {...register("password", { required: true, minLength: 4 })}
          />
          <input
            type="email"
            className="w-full  px-3 py-2 rounded-lg border border-gray-300 outline-none"
            placeholder="enter your email..."
            {...register("email", { required: true ,pattern: /^\S+@\S+$/i})}
          />
          <button
            type="submit"
            className="w-full    bg-rose-500 rounded-lg px-3 py-2 text-white hover:bg-rose-600"
          >
            Signup
          </button>
        </div>
      </form>
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
};

export default SignUp;
