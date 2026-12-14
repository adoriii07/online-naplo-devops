
process.env.DB_PATH = ":memory:";

const request = require("supertest");
const { app, db } = require("./server");

const note = {
  title: "DevOps teszt",
  category: "Személyes",
  content: "Automatizált tesztjegyzet."
};

beforeEach((done) => {
  db.run("DELETE FROM notes", done);
});

afterAll((done) => {
  db.close(done);
});

test("Az alkalmazás működik", async () => {
  const res = await request(app).get("/health");
  expect(res.statusCode).toBe(200);
  expect(res.body.status).toBe("ok");
});

test("A főoldal elérhető", async () => {
  const res = await request(app).get("/");
  expect(res.statusCode).toBe(200);
});

test("A jegyzetlista lekérhető", async () => {
  const res = await request(app).get("/api/notes");
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual([]);
});

test("Új jegyzet létrehozható", async () => {
  const res = await request(app)
    .post("/api/notes")
    .send(note);

  expect(res.statusCode).toBe(201);
  expect(res.body.title).toBe(note.title);

  const list = await request(app).get("/api/notes");
  expect(list.body).toHaveLength(1);
});

test("Üres jegyzet nem menthető", async () => {
  const res = await request(app)
    .post("/api/notes")
    .send({ ...note, title: "" });

  expect(res.statusCode).toBe(400);
});

test("Jegyzet szerkeszthető", async () => {
  const created = await request(app)
    .post("/api/notes")
    .send(note);

  const res = await request(app)
    .put(`/api/notes/${created.body.id}`)
    .send({ ...note, title: "Módosított jegyzet" });

  expect(res.statusCode).toBe(200);

  const list = await request(app).get("/api/notes");
  expect(list.body[0].title).toBe("Módosított jegyzet");
});

test("Jegyzet törölhető", async () => {
  const created = await request(app)
    .post("/api/notes")
    .send(note);

  const res = await request(app)
    .delete(`/api/notes/${created.body.id}`);

  expect(res.statusCode).toBe(200);

  const list = await request(app).get("/api/notes");
  expect(list.body).toHaveLength(0);
});

test("Nem létező jegyzet törlése hibát ad", async () => {
  const res = await request(app)
    .delete("/api/notes/999999");

  expect(res.statusCode).toBe(404);
});

test("Nem létező jegyzet módosítása hibát ad", async () => {
  const res = await request(app)
    .put("/api/notes/999999")
    .send(note);

  expect(res.statusCode).toBe(404);
});
