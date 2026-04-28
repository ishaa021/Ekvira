import { useEffect, useMemo, useState } from "react";

function getHashPath() {
  const hash = window.location.hash.replace(/^#/, "");
  return hash.startsWith("/") ? hash : "/";
}

export default function useHashRoute() {
  const [path, setPath] = useState(getHashPath);

  useEffect(() => {
    const handleHashChange = () => setPath(getHashPath());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return useMemo(() => {
    const parts = path.split("/").filter(Boolean);
    return {
      path,
      page: parts[0] || "home",
      slug: parts[1] || "",
    };
  }, [path]);
}
