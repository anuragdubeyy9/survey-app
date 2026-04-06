import { useEffect } from "react";

const ThankYou = ({ reset }) => {
  useEffect(() => {
    setTimeout(reset, 5000);
  }, []);

  return <h1>Thank you for your time 🙏</h1>;
};

export default ThankYou;