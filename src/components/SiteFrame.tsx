import Footer from "./Footer";
import Header from "./Header";

/** The current site's header and footer around a page. */
export default function SiteFrame({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <div>{children}</div>
      <Footer />
    </>
  );
}
