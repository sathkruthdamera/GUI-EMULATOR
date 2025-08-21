import React from 'react';

export const CohereCommandR: React.FC = () => {
  return (
    <div className="w-full h-full bg-black">
      <iframe
        src="https://huggingface.co/spaces/CohereLabs/c4ai-command/embed"
        title="C4AI Command R+ Hugging Face Space"
        className="w-full h-full border-none"
        allow="accelerometer; ambient-light-sensor; autoplay; battery; camera; cross-origin-isolated; display-capture; document-domain; encrypted-media; execution-while-not-rendered; execution-while-out-of-viewport; fullscreen; geolocation; gyroscope; hid; identity-credentials-get; idle-detection; local-fonts; magnetism; microphone; midi; payment; picture-in-picture; publickey-credentials-get; screen-wake-lock; serial; speaker-selection; usb; web-share; xr-spatial-tracking"
        sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-downloads"
      ></iframe>
    </div>
  );
};
