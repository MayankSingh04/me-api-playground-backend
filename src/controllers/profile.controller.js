import pool from "../db.js";

/**
 * GET /api/profile
 * Returns full profile with skills and projects
 */
export const getProfile = async (req, res) => {
  try {
    // 1. Fetch profile
    const profileResult = await pool.query(
      "SELECT * FROM profile LIMIT 1"
    );

    if (profileResult.rows.length === 0) {
      return res.status(404).json({ message: "Profile not found" });
    }

    const profile = profileResult.rows[0];

    // 2. Fetch skills
    const skillsResult = await pool.query(
      "SELECT skill FROM skills WHERE profile_id = $1",
      [profile.id]
    );

    // 3. Fetch projects
    const projectsResult = await pool.query(
      "SELECT title, description, link FROM projects WHERE profile_id = $1",
      [profile.id]
    );

    // 4. Send combined response
    res.json({
      id: profile.id,
      name: profile.name,
      email: profile.email,
      education: profile.education,
      github: profile.github,
      linkedin: profile.linkedin,
      portfolio: profile.portfolio,
      skills: skillsResult.rows.map(row => row.skill),
      projects: projectsResult.rows
    });
  } catch (err) {
    // 🔥 TEMPORARY DEBUG LOGGING
    console.error("DB ERROR:", err);

    res.status(500).json({
      error: "Internal server error",
      message: err.message
    });
  }
};

/**
 * GET /api/projects?skill=Node
 * Returns projects matching a skill
 */
export const getProjectsBySkill = async (req, res) => {
  const { skill } = req.query;

  try {
    const result = await pool.query(
      `
      SELECT DISTINCT p.title, p.description, p.link
      FROM projects p
      JOIN skills s ON s.profile_id = p.profile_id
      WHERE s.skill ILIKE $1
      `,
      [`%${skill}%`]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("DB ERROR:", err);

    res.status(500).json({
      error: "Internal server error",
      message: err.message
    });
  }
};

/**
 * GET /api/search?q=Computer
 * Search profile by name or education
 */
export const searchProfile = async (req, res) => {
  const { q } = req.query;

  try {
    const result = await pool.query(
      `
      SELECT *
      FROM profile
      WHERE name ILIKE $1 OR education ILIKE $1
      `,
      [`%${q}%`]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("DB ERROR:", err);

    res.status(500).json({
      error: "Internal server error",
      message: err.message
    });
  }
};
