"use client";
import { createGroup } from "@/src/api/api";
import { GroupInput, groupSchema } from "@/src/schema/groupSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";

const CreateGroupForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<GroupInput>({
    resolver: zodResolver(groupSchema),
  });

  const { mutate } = useMutation({
    mutationFn: createGroup,

    onSuccess: () => {
      toast.success("Group successfully created ✅");
      reset();
    },

    onError: (error: any) => {
      if (error?.error === "Group Password already exist") {
        setError("code", {
          type: "manual",
          message: "This code is already used ❌",
        });
      } else {
        toast.error("Group creation failed ❌");
      }
    },
  });

  const onSubmit = (data: GroupInput) => {
    mutate({ name: data.Groupname, code: data.code });
  };

  return (
    <div className="flex justify-center h-dvh bg-gray-100">
      <div className=" bg-white w-100 h-50 mt-20 rounded-2xl flex items-center justify-center">
        <form
          className="flex flex-col gap-4 w-96"
          onSubmit={handleSubmit(onSubmit)}
        >
          <h1 className="text-center font-bold">Create Group</h1>
          <div className="space-x-2 mx-auto">
            <label htmlFor="Groupname">Groupname :</label>
            <input
              placeholder="Groupname"
              id="Groupname"
              className="border rounded-lg pl-2  bg-gray-200"
              {...register("Groupname")}
            />
            {errors.Groupname && (
              <p className="text-red-500 text-sm text-center">
                {errors.Groupname.message}
              </p>
            )}
          </div>
          <div className="space-x-2 mx-auto">
            <label htmlFor="code">code :</label>
            <input
              placeholder="code"
              id="code"
              className="border rounded-lg pl-2 bg-gray-200"
              {...register("code")}
            />
            {errors.code && (
              <p className="text-red-500 text-sm text-center">
                {errors.code.message}
              </p>
            )}
          </div>
          <button
            className="w-30 h-10 bg-blue-600 mx-auto text-taupe-50 cursor-pointer mb-0.5 rounded-sm hover:bg-blue-700 transition"
            type="submit"
          >
            Submit
          </button>
          <Toaster position="bottom-right" />
        </form>
      </div>
    </div>
  );
};

export default CreateGroupForm;
