import AllBooks from "./AllBooks";
import Footer from "./Footer";
import Header from "./Header";
import InformationBox from "./InformationBox";
import LibraryBanner from "./LibraryBanner";
import SearchBox from "./SearchBox";

export default function Home() {
  return (
    <>
      <Header />
      <LibraryBanner />
      <InformationBox />
      <SearchBox />
      <AllBooks />
      <Footer />
    </>
  );
}
