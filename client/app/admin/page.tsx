"use client";

import CreateGroupForm from "@/src/admin/components/CreateGroupForm";
import GroupsList from "@/src/admin/components/GroupsList";
import SubmissionsList from "@/src/admin/components/SubmissionsList";
import { useState } from "react";

export default function AdminPage() {
  const [groupCode, setGroupCode] = useState("");

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-10">Admin Dashboard</h1>

      <CreateGroupForm />

      <div className="mt-5 text-center">
        <GroupsList onSelect={setGroupCode} />
      </div>

      {groupCode && <SubmissionsList groupCode={groupCode} />}
    </div>
  );
}
