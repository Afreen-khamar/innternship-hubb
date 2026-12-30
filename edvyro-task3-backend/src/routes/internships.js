const express = require("express");
const { z } = require("zod");
const { getPool } = require("../db");

const router = express.Router();

const internshipSchema = z.object({
  title: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(120),
  location: z.string().trim().max(120).optional().default("Not specified"),
  work_mode: z.enum(["On-site", "Remote", "Hybrid"]).optional().default("On-site"),
  internship_type: z.string().trim().max(60).optional().default("Internship"),
  stipend: z.string().trim().max(80).optional().default("Not disclosed"),
  duration: z.string().trim().max(60).optional().default("Not specified"),
  description: z.string().trim().max(3000).optional().default(""),
  eligibility: z.string().trim().max(1000).optional().default(""),
  application_url: z.string().trim().url().optional().or(z.literal("")).default(""),
  deadline: z.string().date().optional().nullable()
});

const updateSchema = internshipSchema.partial();

function validate(schema, body) {
  const result = schema.safeParse(body);
  if (!result.success) {
    return {
      ok: false,
      details: result.error.issues.map(issue => ({
        field: issue.path.join("."),
        message: issue.message
      }))
    };
  }
  return { ok: true, data: result.data };
}

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

router.get("/", async (req, res, next) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, Number.parseInt(req.query.limit, 10) || 10));
    const offset = (page - 1) * limit;
    const search = String(req.query.search || "").trim();
    const values = [];
    let where = "";

    if (search) {
      values.push(`%${search}%`);
      where = `WHERE title ILIKE $1 OR company ILIKE $1 OR location ILIKE $1`;
    }

    const pool = getPool();
    const countResult = await pool.query(
      `SELECT COUNT(*)::int AS total FROM internships ${where}`, values
    );
    const total = countResult.rows[0].total;

    const listValues = [...values, limit, offset];
    const listResult = await pool.query(
      `SELECT * FROM internships ${where} ORDER BY created_at DESC LIMIT $${values.length + 1} OFFSET $${values.length + 2}`,
      listValues
    );

    res.status(200).json({
      success: true,
      data: listResult.rows,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) }
    });
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ success: false, error: { code: "INVALID_ID", message: "ID must be a positive integer." } });
    const result = await getPool().query("SELECT * FROM internships WHERE id = $1", [id]);
    if (!result.rowCount) return res.status(404).json({ success: false, error: { code: "INTERNSHIP_NOT_FOUND", message: "Internship record was not found." } });
    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (err) { next(err); }
});

router.post("/", async (req, res, next) => {
  try {
    const checked = validate(internshipSchema, req.body);
    if (!checked.ok) return res.status(400).json({ success: false, error: { code: "VALIDATION_ERROR", message: "Please correct the highlighted fields.", details: checked.details } });
    const d = checked.data;
    const result = await getPool().query(
      `INSERT INTO internships
      (title, company, location, work_mode, internship_type, stipend, duration, description, eligibility, application_url, deadline)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
      [d.title,d.company,d.location,d.work_mode,d.internship_type,d.stipend,d.duration,d.description,d.eligibility,d.application_url,d.deadline || null]
    );
    res.status(201).json({ success: true, message: "Internship created successfully.", data: result.rows[0] });
  } catch (err) { next(err); }
});

router.put("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ success: false, error: { code: "INVALID_ID", message: "ID must be a positive integer." } });
    const checked = validate(updateSchema, req.body);
    if (!checked.ok) return res.status(400).json({ success: false, error: { code: "VALIDATION_ERROR", message: "Please correct the highlighted fields.", details: checked.details } });
    const entries = Object.entries(checked.data);
    if (!entries.length) return res.status(400).json({ success: false, error: { code: "EMPTY_UPDATE", message: "Provide at least one field to update." } });

    const allowed = new Set(["title","company","location","work_mode","internship_type","stipend","duration","description","eligibility","application_url","deadline"]);
    const values = entries.map(([, value]) => value);
    const assignments = entries.map(([key], index) => {
      if (!allowed.has(key)) throw new Error("Unexpected update field");
      return `${key} = $${index + 1}`;
    });
    values.push(id);
    const result = await getPool().query(
      `UPDATE internships SET ${assignments.join(", ")}, updated_at = NOW() WHERE id = $${values.length} RETURNING *`,
      values
    );
    if (!result.rowCount) return res.status(404).json({ success: false, error: { code: "INTERNSHIP_NOT_FOUND", message: "Internship record was not found." } });
    res.status(200).json({ success: true, message: "Internship updated successfully.", data: result.rows[0] });
  } catch (err) { next(err); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ success: false, error: { code: "INVALID_ID", message: "ID must be a positive integer." } });
    const result = await getPool().query("DELETE FROM internships WHERE id = $1 RETURNING id", [id]);
    if (!result.rowCount) return res.status(404).json({ success: false, error: { code: "INTERNSHIP_NOT_FOUND", message: "Internship record was not found." } });
    res.status(200).json({ success: true, message: "Internship deleted successfully.", data: { id } });
  } catch (err) { next(err); }
});

module.exports = router;
