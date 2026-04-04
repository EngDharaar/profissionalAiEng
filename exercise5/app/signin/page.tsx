

"use client"
import { signin } from "@/server/user";
import { useForm } from "react-hook-form";
import { redirect } from "next/navigation";
import { signIn } from "@/lib/auth-client";

const Signup = () => {
  const { register, handleSubmit } = useForm();
  const onSubmit = async (data: any) => {
    await signin(data.email, data.password);
      redirect("/dashboard")
  };
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <form
        action=""
        className="flex flex-col"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="max-w-sm mx-auto space-y-2">
          <input
            type="email"
            className="w-full  p-2 rounded-lg border border-gray-300"
            placeholder="say email.."
            {...register("email", { required: true })}
          />
          <input
            type="password"
            className="w-full  p-2 rounded-lg border border-gray-300"
            placeholder="say password.."
            {...register("password", { required: true })}
          />
          <button className="w-full  bg-rose-500 rounded-lg p-2 text-white">
            signin
          </button>
          <button 
          onClick={()=>signIn.social({provider:"google"})}
          className="bg-green-500 rounded-lg p-2 text-white  cursor-pointer"
          >Sign in With Google</button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
