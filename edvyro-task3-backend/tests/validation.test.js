const test = require("node:test");
const assert = require("node:assert/strict");
const { z } = require("zod");

const schema = z.object({
  title: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(120),
  work_mode: z.enum(["On-site", "Remote", "Hybrid"]).optional()
});

test("accepts a valid internship payload", () => {
  const result = schema.safeParse({ title: "Backend Intern", company: "Acme", work_mode: "Remote" });
  assert.equal(result.success, true);
});

test("rejects a missing company", () => {
  const result = schema.safeParse({ title: "Backend Intern" });
  assert.equal(result.success, false);
});

test("rejects an unsupported work mode", () => {
  const result = schema.safeParse({ title: "Backend Intern", company: "Acme", work_mode: "Anywhere" });
  assert.equal(result.success, false);
});
