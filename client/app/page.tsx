// import GroupsList from "@/src/admin/components/GroupsList";
import GroupsList from "@/src/admin/components/GroupsList";
import SubmissionsList from "@/src/admin/components/SubmissionsList";
import StudentForm from "@/src/components/StudentForm";

export default function Home() {
  return (
    <div className=" bg-white w-150 mx-auto mt-20 rounded-2xl">
      <h1 className="text-2xl mb-6 text-center font-bold">
        Student Submission Portal
      </h1>
      <StudentForm />
    </div>
  );
}
