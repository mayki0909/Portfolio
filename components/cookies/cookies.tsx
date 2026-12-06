import { useEffect, useState } from "react";
import styles from "./cookies.module.scss";

export const Cookies = () => {
  const [accepted, setAccepted] = useState(true);

  const acceptCookies = () => {
    sessionStorage.setItem("cookies", "true");
    setAccepted(true);
  };

  useEffect(() => {
    const cookies = window.sessionStorage.getItem("cookies");
    if (cookies !== "true") setAccepted(false);
  }, []);

  if (accepted) return null;

  return (
    <div className={styles.modal} role="region" aria-label="Cookie notice">
      <p>
        This site tracks visits anonymously using cookies. Close this dialog to
        confirm you are happy with that.
      </p>
      <button onClick={acceptCookies}>Agree and close</button>
    </div>
  );
};
