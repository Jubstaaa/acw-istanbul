import * as migration_20261119_215831_baseline from './20261119_215831_baseline';
import * as migration_20261119_222635_locales_parent_id_indexes from './20261119_222635_locales_parent_id_indexes';

export const migrations = [
  {
    up: migration_20261119_215831_baseline.up,
    down: migration_20261119_215831_baseline.down,
    name: '20261119_215831_baseline',
  },
  {
    up: migration_20261119_222635_locales_parent_id_indexes.up,
    down: migration_20261119_222635_locales_parent_id_indexes.down,
    name: '20261119_222635_locales_parent_id_indexes'
  },
];
