
"use client";

import Script from "next/script";

function MyYarnsWidget({
  apiKey = "sb_chat_xxxx",
  color,
  greeting,
  visitorName,
  visitorEmail,
}) {
  return (
    <Script
      src="https://myyarns.sendbaba.com/chat.js"
      strategy="afterInteractive"
      data-key={apiKey}
      data-color={color}
      data-greeting={greeting}
      data-visitor-name={visitorName}
      data-visitor-email={visitorEmail}
    />
  );
}

export default MyYarnsWidget;
