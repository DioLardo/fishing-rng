
import { getStore } from "@netlify/blobs";

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", {
      status: 405
    });
  }

  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    return new Response("Admin belum dikonfigurasi", {
      status: 500
    });
  }

  const auth = req.headers.get("authorization");

  if (auth !== `Bearer ${password}`) {
    return new Response("Akses ditolak!", {
      status: 401
    });
  }

  try {
    const data = await req.json();

    // LOGIN ADMIN
    if (data.action === "login") {
      return Response.json({
        success: true
      });
    }

    // CEK STATUS EVENT
    if (typeof data.active !== "boolean") {
      return new Response("Status event tidak valid", {
        status: 400
      });
    }

    const event = {
      active: data.active,
      title: typeof data.title === "string"
        ? data.title.slice(0, 80)
        : "",
      updatedAt: new Date().toISOString()
    };

    const store = getStore("global-event");

    await store.setJSON("current", event);

    return Response.json({
      success: true,
      event
    });

  } catch {
    return new Response("Data tidak valid", {
      status: 400
    });
  }
};
