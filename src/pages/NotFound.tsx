import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import PikoFace from "@/components/PikoFace";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="notfound">
      <div>
        <PikoFace messages={["HUH?", "LOST?"]} />
        <h1 className="display">404</h1>
        <p>Oops! Page not found</p>
        <a href="/" className="btn btn--orange">Return to Home</a>
      </div>
    </div>
  );
};

export default NotFound;
