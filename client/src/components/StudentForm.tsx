"use client";

import { useMutation } from "@tanstack/react-query";
import { postSubmission } from "../api/api";
import toast, { Toaster } from "react-hot-toast";
import { useForm } from "react-hook-form";
import { SubmissionInput, submissionSchema } from "../schema/submittionSchema";
import { zodResolver } from "@hookform/resolvers/zod";

const StudentForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SubmissionInput>({ resolver: zodResolver(submissionSchema) });

  // ? with @tanstack/react-query
  const { mutate } = useMutation({
    mutationFn: postSubmission,
    onSuccess: () => {
      toast.success("You Successfully submitted 🎉✅");
      reset();
    },
    onError: () => toast("submit failed ❌"),
  });

  const formSubmit = (data: SubmissionInput) => {
    // ? with @tanstack/react-query
    mutate(data);
  };

  return (
    <div className="flex items-center justify-center flex-col">
      <form
        className="flex flex-col gap-4 w-96"
        onSubmit={handleSubmit(formSubmit)}
      >
        <h2 className="text-2xl font-bold mb-4 text-center underline">
          Register
        </h2>
        <div className="space-x-4">
          <label htmlFor="Full Name">Full Name :</label>
          <input
            placeholder="Full Name"
            id="Full Name"
            className="border rounded-lg pl-2  bg-gray-200"
            {...register("fullname")}
          />
          {errors.fullname && (
            <p className="text-red-500 text-sm text-center">
              {errors.fullname.message}
            </p>
          )}
        </div>
        <div className="space-x-4">
          <label htmlFor="Github URL">Github URL :</label>
          <input
            placeholder="Github URL"
            id="Github URL"
            className="border rounded-lg pl-2 bg-gray-200"
            {...register("githubUrl")}
          />
          {errors.githubUrl && (
            <p className="text-red-500 text-sm text-center">
              {errors.githubUrl.message}
            </p>
          )}
        </div>
        <div className="space-x-4">
          <label htmlFor="Group Code">Group Code :</label>
          <input
            placeholder="Group Code"
            id="Group Code"
            className="border rounded-lg pl-2  bg-gray-200"
            {...register("groupCode")}
          />
          {errors.groupCode && (
            <p className="text-red-500 text-sm text-center">
              {errors.groupCode.message}
            </p>
          )}
        </div>

        <button
          className="w-40 h-10 bg-green-700 mx-auto text-taupe-50 cursor-pointer mb-1 rounded-sm hover:bg-green-500  hover:text-black"
          type="submit"
        >
          Submit
        </button>
        <Toaster position="bottom-right" />
      </form>
    </div>
  );
};

export default StudentForm;
