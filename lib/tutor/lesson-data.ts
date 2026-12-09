import type { LessonDef } from "./lesson-types"
import { MODULE_1 } from "./packs/module1"
import { MODULE_2 } from "./packs/module2"
import { MODULE_3 } from "./packs/module3"

export const LESSON_DEFS: Record<number, LessonDef> = {
  ...MODULE_1,
  ...MODULE_2,
  ...MODULE_3,
}
