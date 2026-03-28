export type Submission = {
  _id: string;
  fullname: string;
  githubUrl: string;
  groupCode: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CreateSubmission = {
  fullname: string;
  githubUrl: string;
  groupCode: string;
};
