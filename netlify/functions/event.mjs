
import { getStore } from "@netlify/blobs";

export default async () => {
  const store = getStore("global-event");

  const event = await store.get("current", {
    type: "json",
    consistency: "strong"
  });

  return new Response(
    JSON.stringify(event || {
      announcement: null,
      coin: null,
      luck: null
    }),
    {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    }
  );
};
