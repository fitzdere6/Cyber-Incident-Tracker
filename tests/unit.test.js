const { validateIncident } = require("../src/app");

describe("validateIncident", () => {
    test("accepts a valid incident", () => {
        expect(validateIncident({
            title: "Malware",
            description: "Detected malware",
            severity: "High"
        })).toBe(true);
    });

    test("rejects missing title", () => {
        expect(validateIncident({
            description: "Detected malware",
            severity: "High"
        })).toBe(false);
    });

    test("rejects invalid severity", () => {
        expect(validateIncident({
            title: "Malware",
            description: "Detected malware",
            severity: "Very High"
        })).toBe(false);
    });
});