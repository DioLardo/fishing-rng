import { getStore } from "@netlify/blobs";

export default async () => {
  const store = getStore("global-event");

  const event = await store.get("current", {
    type: "json",
    consistency: "strong"
  });

  return new Response(
    JSON.stringify(event || { active: false }),
    {
      headers: {
        "Content-Type": "application/json"
      }
    }
  );
};
