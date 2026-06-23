import useAuthStore from "../../store/authStore";

export default function Profile() {
  const user = useAuthStore(
    (state) => state.user
  );

  return (
    <div className="bg-white rounded-xl p-6">
      <h1 className="text-2xl font-bold mb-5">
        My Profile
      </h1>

      <p>Name : {user?.full_name}</p>
      <p>Email : {user?.email}</p>
      <p>Phone : {user?.phone}</p>
      <p>Role : {user?.role}</p>
    </div>
  );
}