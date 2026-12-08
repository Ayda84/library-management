import Header from "../Header";
import AdminPanel from "./AdminPanel";
import AdminTabs from "./AdminTabs";


export default function AdminHome() {
  return (
    <>
      <Header/>
      <AdminTabs/>
      <AdminPanel/>
    </>
  );
}
