import { beforeEach, describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "./app.js";
import { db } from "./db.js";

if (process.env.DB_PATH !== ":memory:") {
  throw new Error("Tests must use the in-memory database");
}

beforeEach(() => {
  db.exec("DELETE FROM habits");
});

describe("POST /habits", () => {
  it("creates a habit", async () => {
    const res = await request(app).post("/habits").send({ name: " read  " });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe("read");
  });

  it("returns 400 for invalid name", async () => {
    const res = await request(app).post("/habits").send({ name: " " });
    expect(res.status).toBe(400);
  });
});

describe("GET /habits/:id", () => {
  it("returns a habit by id", async () => {
    const habit = await request(app).post("/habits").send({ name: "meditate" });
    const habitId: number = habit.body.id;

    const res = await request(app).get(`/habits/${habitId}`);
    expect(res.status).toBe(200);
    expect(res.body.name).toBe("meditate");
  });

  it("returns 404 for habit not found", async () => {
    const res = await request(app).get("/habits/999");
    expect(res.status).toBe(404);
  });
});

describe("PUT /habits/:id", () => {
  // antes de rodar os teste cria um hábito para usá-lo em cada um.
  let habitId: number;

  beforeEach(async () => {
    const res = await request(app).post("/habits").send({ name: "test" });
    habitId = res.body.id;
  });

  it("updates the habit name", async () => {
    const res = await request(app)
      .put("/habits/" + habitId)
      .send({ name: "updated" });
    expect(res.status).toBe(200);

    const found = await request(app).get("/habits/" + habitId);
    expect(found.body.name).toBe("updated");
  });

  it("error 400 for invalid name", async () => {
    const res = await request(app)
      .put("/habits/" + habitId)
      .send({ name: 123 });
    expect(res.status).toBe(400);
  });

  it("error 404 for habit not found", async () => {
    const res = await request(app).put("/habits/999").send({ name: "updated" });
    expect(res.status).toBe(404);
  });
});

describe("DELETE /habits/:id", () => {
  let habitId: number;
  beforeEach(async () => {
    const habit = await request(app).post("/habits").send({ name: "test" });
    habitId = habit.body.id;
  });

  it("deletes a habit", async () => {
    const res = await request(app).delete("/habits/" + habitId);
    expect(res.status).toBe(204);

    const found = await request(app).get("/habits/" + habitId);
    expect(found.status).toBe(404);
  });

  it("error 404 for not found habit", async () => {
    const res = await request(app).delete("/habits/999");
    expect(res.status).toBe(404);
  });
});

describe("errors", () => {
  it("404 route not found", async () => {
    const res = await request(app).get("/404");

    expect(res.status).toBe(404);
    expect(res.body.error).toBe("route not found");
  });

  it("400 invalid json", async () => {
    const res = await request(app)
      .post("/habits")
      .set('Content-Type', 'application/json')
      .send('{name: "Read"');
    
    expect(res.status).toBe(400)
    expect(res.body.error).toBe("invalid JSON")
  });
});
