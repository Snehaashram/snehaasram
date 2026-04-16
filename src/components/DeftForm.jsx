import React, { useEffect } from 'react';

const DeftForm = ({ formId = "834a1f1a-1fca-45e4-8998-5628076b27b6" }) => {
  useEffect(() => {
    // Check if script is already loaded
    if (!document.querySelector('script[src="https://cdn.deftform.com/embed.js"]')) {
      const script = document.createElement('script');
      script.src = "https://cdn.deftform.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
    } else {
      // If script already exists, we might need to re-initialize it for the new div
      // DeftForm usually auto-initializes on DOM load, but in SPAs it might need a trigger
      // Many embed scripts have an init() function or similar. 
      // If it doesn't auto-init, we might need to call it.
      // Looking at the script, it likely scans for .deftform elements.
      if (window.DeftForm && typeof window.DeftForm.init === 'function') {
        window.DeftForm.init();
      }
    }
  }, []);

  return (
    <div 
      className="deftform" 
      data-form-id={formId} 
      data-form-width="100%" 
      data-form-align="center" 
      data-form-auto-height="1"
    ></div>
  );
};

export default DeftForm;
