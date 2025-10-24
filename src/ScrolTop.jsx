import { useEffect } from "react";
import { useLocation } from "react-router";

const ScrollTop = () => {
  const { pathName } = useLocation();

  useEffect(() => {
    window.scroll(0, 0);
  }, [pathName]);
  return null;
};

export default ScrollTop;
