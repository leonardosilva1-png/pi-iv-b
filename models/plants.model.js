import { DatabaseEntity } from "../db/pool.js";

class PlantsModel extends DatabaseEntity {
  constructor() {
    super({
      table: "plants",
      columns: ["common_name", "scientific_name"],
    });
  }
}

export const plants = new PlantsModel();
