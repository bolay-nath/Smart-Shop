import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
  title: "Smart Shop. - Store Dashboard",
  description: "Smart Shop. - Store Dashboard",
};

export default function RootAdminLayout({ children }) {
  return (
    <>
      <StoreLayout>{children}</StoreLayout>
    </>
  );
}
