import { useRef } from "react";

import HCaptcha from "@hcaptcha/react-hcaptcha";

const Captcha = ({ setToken }: { setToken: (token: string) => void }) => {
  const captchaRef = useRef(null);

  return (
    <HCaptcha
      sitekey={process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY!}
      ref={captchaRef}
      onVerify={(token) => setToken(token)}
      onExpire={() => setToken("")}
    />
  );
};

export default Captcha;
