import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

export default function Profile() {
  const user = useSelector((state: RootState) => state);

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", width: "300px" }}>
      <h3>Thông tin cá nhân</h3>
      <p>Id: {user.id}</p>
      <p>Họ và tên: {user.userName}</p>
      <p>Giới tính: {user.gender}</p>
      <p>Ngày sinh: {user.dateBirth}</p>
      <p>Địa chỉ: {user.address}</p>
    </div>
  );
}
