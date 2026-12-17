import * as migration_20261209_123650 from "./20261209_123650";
import * as migration_20261217_143841_row_ids from "./20261217_143841_row_ids";

export const migrations = [
  {
    up: migration_20261209_123650.up,
    down: migration_20261209_123650.down,
    name: "20261209_123650",
  },

  {
    up: migration_20261217_143841_row_ids.up,
    down: migration_20261217_143841_row_ids.down,
    name: "20261217_143841_row_ids",
  },
];
