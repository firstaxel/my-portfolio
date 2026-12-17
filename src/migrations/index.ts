import * as migration_20261209_123650 from "./20261209_123650";
import * as migration_20261217_143841_row_ids from "./20261217_143841_row_ids";
import * as migration_20261217_160000_array_row_uuids from "./20261217_160000_array_row_uuids";
import * as migration_20261217_161500_array_row_sequences from "./20261217_161500_array_row_sequences";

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

  {
    up: migration_20261217_160000_array_row_uuids.up,
    down: migration_20261217_160000_array_row_uuids.down,
    name: "20261217_160000_array_row_uuids",
  },

  {
    up: migration_20261217_161500_array_row_sequences.up,
    down: migration_20261217_161500_array_row_sequences.down,
    name: "20261217_161500_array_row_sequences",
  },
];
