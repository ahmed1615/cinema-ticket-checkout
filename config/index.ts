/**
 * Config barrel export.
 *
 * Import any config value from this single entry point:
 * ```typescript
 * import { getExampleConfig, getExampleUrls, getEntitiesForEnvironment } from '../../config';
 * ```
 */

export type { EnvironmentConfig, ExampleEnvironment } from "./environments";
export { exampleEnvironments, getExampleConfig } from "./environments";

export type { EntityConfig } from "./entities.config";
export {
  AVAILABLE_ENTITIES,
  getEntitiesForEnvironment,
  getDefaultEntity,
} from "./entities.config";

export type { NavigationUrls } from "./urls";
export { getExampleUrls } from "./urls";
