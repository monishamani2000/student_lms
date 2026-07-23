// const db = require('../config/db');

// // Recalculates progress % and level based on how much profile data exists
// async function recalcLevel(userId) {
//   const [[profile]] = await db.query('SELECT * FROM profiles WHERE user_id = ?', [userId]);
//   const [[{ certCount }]] = await db.query(
//     'SELECT COUNT(*) AS certCount FROM certificates WHERE user_id = ?', [userId]
//   );
//   const [[{ portfolioCount }]] = await db.query(
//     'SELECT COUNT(*) AS portfolioCount FROM portfolio_items WHERE user_id = ?', [userId]
//   );
//   const [[{ badgeCount }]] = await db.query(
//     'SELECT COUNT(*) AS badgeCount FROM badges WHERE user_id = ?', [userId]
//   );

//   let score = 0;
//   if (profile.bio) score += 10;
//   if (profile.resume_url) score += 20;
//   if (profile.linkedin_url) score += 10;
//   if (profile.github_url) score += 10;
//   score += certCount * 15;
//   score += portfolioCount * 15;
//   score += badgeCount * 10;

//   const percent = Math.min(score, 100);
//   const level = Math.floor(percent / 20) + 1;

//   await db.query(
//     'UPDATE profiles SET progress_percent = ?, profile_level = ? WHERE user_id = ?',
//     [percent, level, userId]
//   );

//   return { percent, level };
// }

// // GET /api/profile  -> full profile for logged-in student
// exports.getProfile = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const [[profile]] = await db.query('SELECT * FROM profiles WHERE user_id = ?', [userId]);
//     const [certificates] = await db.query('SELECT * FROM certificates WHERE user_id = ?', [userId]);
//     const [portfolioItems] = await db.query('SELECT * FROM portfolio_items WHERE user_id = ?', [userId]);
//     const [badges] = await db.query('SELECT * FROM badges WHERE user_id = ?', [userId]);

//     res.json({ profile, certificates, portfolioItems, badges });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// // PUT /api/profile  -> update bio / linkedin / github
// exports.updateProfile = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const { bio, linkedin_url, github_url } = req.body;

//     await db.query(
//       'UPDATE profiles SET bio = ?, linkedin_url = ?, github_url = ? WHERE user_id = ?',
//       [bio, linkedin_url, github_url, userId]
//     );

//     const levelInfo = await recalcLevel(userId);
//     res.json({ message: 'Profile updated', ...levelInfo });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// // POST /api/profile/resume  -> upload resume file
// exports.uploadResume = async (req, res) => {
//   try {
//     const userId = req.userId;
//     if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

//     const fileUrl = `/uploads/${req.file.filename}`;
//     await db.query('UPDATE profiles SET resume_url = ? WHERE user_id = ?', [fileUrl, userId]);

//     const levelInfo = await recalcLevel(userId);
//     res.json({ message: 'Resume uploaded', fileUrl, ...levelInfo });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// // POST /api/profile/certificate  -> upload a certificate
// exports.addCertificate = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const { title, issued_date } = req.body;
//     if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

//     const fileUrl = `/uploads/${req.file.filename}`;
//     await db.query(
//       'INSERT INTO certificates (user_id, title, file_url, issued_date) VALUES (?, ?, ?, ?)',
//       [userId, title, fileUrl, issued_date]
//     );

//     const levelInfo = await recalcLevel(userId);
//     res.json({ message: 'Certificate added', ...levelInfo });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// // POST /api/profile/portfolio  -> add a portfolio project (no file needed)
// exports.addPortfolioItem = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const { title, description, project_link } = req.body;

//     await db.query(
//       'INSERT INTO portfolio_items (user_id, title, description, project_link) VALUES (?, ?, ?, ?)',
//       [userId, title, description, project_link]
//     );

//     const levelInfo = await recalcLevel(userId);
//     res.json({ message: 'Portfolio item added', ...levelInfo });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// };








const db = require('../config/db');

// Recalculates progress % and level based on how much profile data exists
async function recalcLevel(userId) {
  const [[profile]] = await db.query('SELECT * FROM profiles WHERE user_id = ?', [userId]);
  const [[{ certCount }]] = await db.query(
    'SELECT COUNT(*) AS certCount FROM certificates WHERE user_id = ?', [userId]
  );
  const [[{ portfolioCount }]] = await db.query(
    'SELECT COUNT(*) AS portfolioCount FROM portfolio_items WHERE user_id = ?', [userId]
  );
  const [[{ badgeCount }]] = await db.query(
    'SELECT COUNT(*) AS badgeCount FROM badges WHERE user_id = ?', [userId]
  );

  let score = 0;
  if (profile.bio) score += 10;
  if (profile.resume_url) score += 15;
  if (profile.linkedin_url) score += 5;
  if (profile.github_url) score += 5;
  if (profile.department) score += 5;
  if (profile.year_of_study) score += 5;
  if (profile.college_name) score += 5;
  if (profile.location) score += 5;
  score += certCount * 10;
  score += portfolioCount * 10;
  score += badgeCount * 5;
  score += Math.min(profile.quiz_score || 0, 20); // quiz contributes up to 20 points

  const percent = Math.min(score, 100);
  const level = Math.floor(percent / 20) + 1;

  await db.query(
    'UPDATE profiles SET progress_percent = ?, profile_level = ? WHERE user_id = ?',
    [percent, level, userId]
  );

  return { percent, level };
}

// GET /api/profile  -> full profile for logged-in student
exports.getProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const [[profile]] = await db.query('SELECT * FROM profiles WHERE user_id = ?', [userId]);
    const [certificates] = await db.query('SELECT * FROM certificates WHERE user_id = ?', [userId]);
    const [portfolioItems] = await db.query('SELECT * FROM portfolio_items WHERE user_id = ?', [userId]);
    const [badges] = await db.query('SELECT * FROM badges WHERE user_id = ?', [userId]);

    res.json({ profile, certificates, portfolioItems, badges });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/profile  -> update bio / linkedin / github
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { bio, linkedin_url, github_url, department, year_of_study, college_name, location } = req.body;

    await db.query(
      `UPDATE profiles
       SET bio = ?, linkedin_url = ?, github_url = ?, department = ?,
           year_of_study = ?, college_name = ?, location = ?
       WHERE user_id = ?`,
      [bio, linkedin_url, github_url, department, year_of_study, college_name, location, userId]
    );

    const levelInfo = await recalcLevel(userId);
    res.json({ message: 'Profile updated', ...levelInfo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/profile/resume  -> upload resume file
exports.uploadResume = async (req, res) => {
  try {
    const userId = req.userId;
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const fileUrl = `/uploads/${req.file.filename}`;
    await db.query('UPDATE profiles SET resume_url = ? WHERE user_id = ?', [fileUrl, userId]);

    const levelInfo = await recalcLevel(userId);
    res.json({ message: 'Resume uploaded', fileUrl, ...levelInfo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/profile/certificate  -> upload a certificate
exports.addCertificate = async (req, res) => {
  try {
    const userId = req.userId;
    const { title, issued_date } = req.body;
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const fileUrl = `/uploads/${req.file.filename}`;
    await db.query(
      'INSERT INTO certificates (user_id, title, file_url, issued_date) VALUES (?, ?, ?, ?)',
      [userId, title, fileUrl, issued_date]
    );

    const levelInfo = await recalcLevel(userId);
    res.json({ message: 'Certificate added', ...levelInfo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/profile/portfolio  -> add a portfolio project (no file needed)
exports.addPortfolioItem = async (req, res) => {
  try {
    const userId = req.userId;
    const { title, description, project_link } = req.body;

    await db.query(
      'INSERT INTO portfolio_items (user_id, title, description, project_link) VALUES (?, ?, ?, ?)',
      [userId, title, description, project_link]
    );

    const levelInfo = await recalcLevel(userId);
    res.json({ message: 'Portfolio item added', ...levelInfo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};