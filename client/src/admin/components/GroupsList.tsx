"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteGroup, getGroups } from "@/src/api/api";
import { Group } from "@/src/types/group.types";
import { useState } from "react";

type Props = {
  onSelect: (code: string) => void;
};

export default function GroupsList({ onSelect }: Props) {
  const { data } = useQuery({
    queryKey: ["groups"],
    queryFn: getGroups,
  });
  // console.log("REACT QUERY DATA 👉", data);

  const [showGroups, setShowGroups] = useState(false);

  const handleShow = () => {
    setShowGroups(true);
  };

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteGroup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["groups"] });
    },
  });

  return (
    <div>
      <h2 className="font-bold mb-4">Groups</h2>

      {!showGroups && (
        <button
          onClick={handleShow}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Show Groups
        </button>
      )}

      {showGroups &&
        data?.map((group: Group) => (
          <div
            key={group._id}
            className="border p-3 max-w-[500px] mx-auto hover:bg-gray-200 my-1.5"
          >
            <button
              onClick={() => onSelect(group.code)}
              className="mr-4  px-3 py-1 bg-blue-500 text-white rounded cursor-pointer"
            >
              Show members
            </button>
            {group.name} ({group.code})
            <button
              onClick={() => deleteMutation.mutate(group._id)}
              className="px-2 py-1 bg-red-500 text-white rounded ml-1.5 cursor-pointer"
            >
              Delete
            </button>
          </div>
        ))}
    </div>
  );
}
