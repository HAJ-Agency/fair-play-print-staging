import { useEffect } from "react";
import { scrollToTop } from "../helpers/functions.jsx";

import RegistrationForm from "../components/RegistrationForm.jsx";

export default function StartSellingPage() {
  useEffect(() => {
    scrollToTop();
  }, []);

  return (
    <div className="start-selling-page">
      <div className="heading-wrapper">
        <h1 className="clash-font">Anmäl intresse</h1>
        <p>Anmälan skickas till oss för granskning. Så fort vi godkänt er anmälan återkommer vi via mail med mer information.</p>
      </div>
      <RegistrationForm />
    </div>
  );
}
