import pool from "./connection.js";

const IDENT_RE = /^[a-zA-Z_][a-zA-Z0-9_]*$/;

const qid = (s) => {
  if (!IDENT_RE.test(s)) throw new Error(`ident inválido: ${s}`);
  return `"${s}"`;
};

export class DatabaseEntity {
  constructor({ table, columns }) {
    this.db = pool;
    this.table = table;
    this.columns = new Set(columns);
  }

  async health() {
    return await this.db.query("SELECT 1 AS ok");
  }

  _filterRow(row) {
    const cols = Object.keys(row).filter((c) => this.columns.has(c));

    if (!cols.length) throw new Error("sem colunas válidas");

    const vals = cols.map((c) => row[c]);

    return {
      colsSQL: cols.map(qid).join(", "),
      placeholders: cols.map((_, i) => `$${i + 1}`).join(", "),
      vals,
    };
  }

  async findAll() {
    const sql = `SELECT * FROM ${qid(this.table)} order by id`;
    const r = await this.db.query(sql);
    return r.rows;
  }

  async findBy(value) {
    const conditions = Array.from(this.columns)
      .map((col) => `UPPER(${qid(col)}) LIKE UPPER('%' || $1 || '%')`)
      .join(" OR ");

    const sql = `SELECT * FROM ${qid(this.table)} WHERE ${conditions}`;

    const r = await this.db.query(sql, [value]);

    return r.rows;
  }

  async create(row, { returning = "*" } = {}) {
    const { colsSQL, placeholders, vals } = this._filterRow(row);

    const sql = `INSERT INTO ${qid(this.table)} (${colsSQL})
                 VALUES (${placeholders})
                 RETURNING ${returning}`;

    const r = await this.db.query(sql, vals);
    return r.rows[0];
  }

  async update(row, id) {
    const { colsSQL, vals } = this._filterRow(row);

    const sql = `UPDATE ${qid(this.table)} 
                 SET ${colsSQL
                   .split(", ")
                   .map((col, i) => `${col} = $${i + 1}`)
                   .join(", ")}
                 WHERE id = $${vals.length + 1}`;

    const r = await this.db.query(sql, [...vals, id]);
    return r.rowCount;
  }

  async remove(id) {
    const sql = `DELETE FROM ${qid(this.table)} WHERE id = $1`;
    const r = await this.db.query(sql, [id]);
    return r.rowCount;
  }
}
