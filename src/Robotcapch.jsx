import React, { useEffect } from 'react';

const  Robotcapch = () => {
  useEffect(() => {
    // Load reCAPTCHA script
    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="recaptcha-placeholder bg-white  rounded shadow-sm w-100 text-center">
      {/* Google reCAPTCHA widget will appear here */}
      <div
        className="g-recaptcha"
        data-sitekey="YOUR_SITE_KEY_HERE"
      ></div>
    </div>
  );
};

export default Robotcapch;
