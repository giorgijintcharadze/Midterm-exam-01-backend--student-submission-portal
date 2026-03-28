import { CreateGroup } from "../types/group.types";
import { CreateSubmission } from "../types/submission.types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const postSubmission = async (data: CreateSubmission) => {
  const res = await fetch(`${API_URL}/submissions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const json = await res.json();

  if (!res.ok) {
    throw json;
  }

  return json;
};

// CREATE GROUP
export const createGroup = async (data: CreateGroup) => {
  const res = await fetch(`${API_URL}/groups`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = await res.json();

  if (!res.ok) {
    throw json;
  }

  return json;
};

// GET GROUPS
export const getGroups = async () => {
  const res = await fetch(`${API_URL}/groups`);
  const json = await res.json();

  if (!res.ok) {
    throw json;
  }

  return json.getGroup;
};

// GET SUBMISSIONS BY GROUP
export const getSubmissions = async (groupCode: string) => {
  const res = await fetch(`${API_URL}/submissions/${groupCode}`);

  const json = await res.json();

  console.log("SUBMISSIONS RESPONSE 👉", json);

  if (!res.ok) {
    throw json;
  }

  return json;
};

// MARK AS READ
export const markAsRead = async (id: string) => {
  const res = await fetch(`${API_URL}/submissions/${id}`, {
    method: "PATCH",
  });

  const json = await res.json();

  if (!res.ok) {
    throw json;
  }

  return json;
};

// DELETE SUBMISSION
export const deleteSubmission = async (id: string) => {
  const res = await fetch(`${API_URL}/submissions/${id}`, {
    method: "DELETE",
  });

  const json = await res.json();

  if (!res.ok) {
    throw json;
  }

  return json;
};

export const deleteGroup = async (id: string) => {
  const res = await fetch(`${API_URL}/groups/${id}`, {
    method: "DELETE",
  });

  const json = await res.json();

  if (!res.ok) {
    throw json;
  }

  return json;
};
