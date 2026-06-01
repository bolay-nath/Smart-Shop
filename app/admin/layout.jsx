import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
  title: "Smart Shop. - Admin",
  description: "Smart Shop. - Admin",
};

export default function RootAdminLayout({ children }) {
  return (
    <>
      <AdminLayout>{children}</AdminLayout>
    </>
  );
}
