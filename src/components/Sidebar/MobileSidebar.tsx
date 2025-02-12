"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SidebarContent from "./SidebarContent";

const MobileSidebar = ({ className }: { className?: string }) => {
  const sidebarRef = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Change Header Background on Scrolling
    const hamburgerButton = document.getElementById("hamburger-button");
    if (hamburgerButton)
      hamburgerButton.onclick = () => setOpen((status) => !status);
  }, []);

  const Nav_animation = {
    open: {
      x: 0,
      width: "20rem",
      transition: {
        damping: 40,
      },
    },
    closed: {
      x: -320,
      width: 0,
      transition: {
        damping: 40,
        delay: 0.15,
      },
    },
  };

  return (
    <div className={className}>
      {/* overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 max-h-screen z-[998] bg-black/50 ${
          open ? "block" : "hidden"
        }`}
      />
      {/* overlay */}

      <motion.div
        ref={sidebarRef}
        variants={Nav_animation}
        initial={{ x: -320 }}
        animate={open ? "open" : "closed"}
        className="z-[999] min-w-[20rem] overflow-hidden fixed top-0 h-screen bg-white dark:bg-dark-300"
      >
        <SidebarContent />
      </motion.div>
    </div>
  );
};

export default MobileSidebar;
