import NavBarComponent from "@/components/navbar";

export default function UserLayout({ children }) {
  return (
    <>
      <NavBarComponent></NavBarComponent>
      <main>{children}</main>
    </>
  );
}
