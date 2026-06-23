import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function StaffList() {
  const [staff, setStaff] = useState([]);

  useEffect(() => {
    loadStaff();
  }, []);

  const loadStaff = async () => {
    const { data } = await api.get("/admin");

    setStaff(data);
  };

  return (
    <div className="bg-white p-5 rounded-xl">
      <h1 className="text-2xl font-bold mb-4">
        Staff
      </h1>

      <table className="w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {staff.map((item) => (
            <tr key={item.id}>
              <td>{item.full_name}</td>
              <td>{item.email}</td>
              <td>{item.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}