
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

    if (data.action === "login") {
      return Response.json({ success: true });
    }

    const store = getStore("global-event");

    let event = await store.get("current", {
      type: "json"
    }) || {};

    const now = Date.now();

    if (data.action === "announcement") {
      if (typeof data.text !== "string" ||
          !data.text.trim()) {
        return new Response("Pesan kosong", {
          status: 400
        });
      }

      event.announcement = {
        text: data.text.trim().slice(0, 200),
        expiresAt: now + 10000
      };

    } else if (data.action === "coin") {
      event.coin = {
        multiplier: 2,
        expiresAt: now + 180000
      };

    } else if (data.action === "luck") {
      event.luck = {
        multiplier: 2,
        expiresAt: now + 180000
      };

    } else if (data.action === "stop") {
      event.coin = null;
      event.luck = null;
      event.announcement = null;

    } else {
      return new Response("Action tidak dikenal", {
        status: 400
      });
    }

    event.updatedAt = new Date().toISOString();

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
