import React from "react";
import Topbar from "./Topbar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

function AllCompo() {
  return (
    <>
      <ScrollToTop />
      <Topbar />
      <Navbar />
    </>
  );
}

export default AllCompo;
