const request = require("supertest");
const app = require("../server");

describe("Task Manager API", () => {
  test("GET /health returns OK", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "OK" });
  });

  test("GET /api/tasks lists tasks", async () => {
    const res = await request(app).get("/api/tasks");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(2);
  });

  test("GET /api/tasks/:id returns one task, 404 if missing", async () => {
    expect((await request(app).get("/api/tasks/1")).body.id).toBe(1);
    expect((await request(app).get("/api/tasks/9999")).status).toBe(404);
  });

  test("POST /api/tasks creates a task", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "  Write tests " });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ title: "Write tests", completed: false });
  });

  test("POST /api/tasks rejects empty or missing title", async () => {
    expect((await request(app).post("/api/tasks").send({ title: "" })).status).toBe(400);
    expect((await request(app).post("/api/tasks").send({})).status).toBe(400);
  });

  test("PUT /api/tasks/:id updates a task", async () => {
    const res = await request(app).put("/api/tasks/1").send({ completed: true });
    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
    expect((await request(app).put("/api/tasks/9999").send({})).status).toBe(404);
  });

  test("DELETE /api/tasks/:id deletes a task", async () => {
    const created = await request(app).post("/api/tasks").send({ title: "temp" });
    const res = await request(app).delete(`/api/tasks/${created.body.id}`);
    expect(res.status).toBe(200);
    expect((await request(app).delete(`/api/tasks/${created.body.id}`)).status).toBe(404);
  });

  test("unknown route returns JSON 404", async () => {
    const res = await request(app).get("/nope");
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });

  test("malformed JSON returns 400", async () => {
    const res = await request(app).post("/api/tasks").set("Content-Type", "application/json").send("{bad");
    expect(res.status).toBe(400);
  });

  test("GET /metrics exposes Prometheus metrics", async () => {
    await request(app).get("/api/tasks");
    const res = await request(app).get("/metrics");
    expect(res.status).toBe(200);
    expect(res.text).toContain("http_requests_total");
    expect(res.text).toContain("http_request_duration_seconds");
  });
});
