import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'db.zytrano.top',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'u37_2vTEItyxFP',
  password: process.env.DB_PASS || 'ldjpMGc8LWb0StpnnmBTCpkv',
  database: process.env.DB_NAME || 's37_CLOUDCODE_SERVERS',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const prefix = process.env.DB_PREFIX || 'phantom_';

export async function initDatabase() {
  const connection = await pool.getConnection();
  try {
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS \`${prefix}users\` (
        id VARCHAR(255) PRIMARY KEY,
        username VARCHAR(255) NOT NULL,
        discriminator VARCHAR(10) DEFAULT '0',
        avatar VARCHAR(255) DEFAULT NULL,
        email VARCHAR(255) DEFAULT NULL,
        access_token TEXT,
        refresh_token TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log(`[DB] Table ${prefix}users ready`);
  } finally {
    connection.release();
  }
}

export async function upsertUser(user: {
  id: string;
  username: string;
  discriminator: string;
  avatar: string | null;
  email: string | null;
  access_token: string;
  refresh_token: string | null;
}) {
  const connection = await pool.getConnection();
  try {
    await connection.execute(
      `INSERT INTO \`${prefix}users\` (id, username, discriminator, avatar, email, access_token, refresh_token)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         username = VALUES(username),
         discriminator = VALUES(discriminator),
         avatar = VALUES(avatar),
         email = VALUES(email),
         access_token = VALUES(access_token),
         refresh_token = VALUES(refresh_token)`,
      [
        user.id,
        user.username,
        user.discriminator,
        user.avatar,
        user.email,
        user.access_token,
        user.refresh_token,
      ]
    );
  } finally {
    connection.release();
  }
}

export async function getUser(userId: string) {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.execute(
      `SELECT * FROM \`${prefix}users\` WHERE id = ?`,
      [userId]
    );
    const result = rows as any[];
    return result.length > 0 ? result[0] : null;
  } finally {
    connection.release();
  }
}

export default pool;
