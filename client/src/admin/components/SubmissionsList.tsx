"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteSubmission, getSubmissions, markAsRead } from "@/src/api/api";
import { Submission } from "@/src/types/submission.types";
import toast, { Toaster } from "react-hot-toast";
import { useEffect } from "react";

type Props = {
  groupCode: string;
};

export default function SubmissionsList({ groupCode }: Props) {
  const { data } = useQuery({
    queryKey: ["submissions", groupCode],
    queryFn: () => getSubmissions(groupCode),
    enabled: !!groupCode,
  });

  const queryClient = useQueryClient();

  const markMutation = useMutation({
    mutationFn: markAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["submissions", groupCode] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteSubmission,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["submissions", groupCode] });
    },
  });

  useEffect(() => {
    if (data && data.length === 0) {
      toast("No submissions found ❌");
    }
  }, [data]);

  return (
    <div className="mt-10">
      <Toaster position="bottom-right" />
      <h2 className="font-bold mb-4 text-center">Submissions</h2>

      {!data || data.length === 0 ? (
        <p className="text-center text-gray-500">❌ No submissions found</p>
      ) : (
        data?.map((sub: Submission) => (
          <div key={sub._id} className="border p-3 max-w-[500px] mx-auto">
            <p>{sub.fullname}</p>

            <a href={sub.githubUrl} target="_blank" className="text-blue-500">
              Github
            </a>

            <p>{sub.isRead ? " ✅ read" : " ❌unread"}</p>
            <p>Status: {sub.isRead ? "Read" : "Unread"}</p>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => markMutation.mutate(sub._id)}
                className="px-2 py-1 bg-green-500 text-white rounded"
              >
                Mark as Read
              </button>

              <button
                onClick={() => deleteMutation.mutate(sub._id)}
                className="px-2 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
