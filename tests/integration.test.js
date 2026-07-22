const request = require("supertest");
const { app } = require("../src/app");

describe("Cyber Incident API", () => {

    test("GET /health", async () => {
        const res = await request(app).get("/health");

        expect(res.statusCode).toBe(200);
        expect(res.body.status).toBe("healthy");
    });

    test("GET /api/incidents", async () => {
        const res = await request(app).get("/api/incidents");

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    test("POST /api/incidents", async () => {
        const res = await request(app)
            .post("/api/incidents")
            .send({
                title: "Test Incident",
                description: "Testing",
                severity: "Medium"
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.title).toBe("Test Incident");
    });

});