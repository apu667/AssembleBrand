import Script from "next/script";

export default function TawkToChat() {
  const propertyId = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID;
  const widgetId = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID;

  if (!propertyId || !widgetId) return null;
  if (!/^[A-Za-z0-9_-]+$/.test(propertyId) || !/^[A-Za-z0-9_-]+$/.test(widgetId)) return null;

  return (
    <Script
      id="tawk-to-chat"
      src={`https://embed.tawk.to/${propertyId}/${widgetId}`}
      strategy="lazyOnload"
      crossOrigin="anonymous"
    />
  );
}
