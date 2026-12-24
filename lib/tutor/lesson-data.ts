import type { LessonDef } from "./lesson-types"
import { MODULE_1 } from "./packs/module1"
import { MODULE_2 } from "./packs/module2"
import { MODULE_3 } from "./packs/module3"
import { MODULE_4 } from "./packs/module4"
import { MODULE_5 } from "./packs/module5"
import { REPAIR } from "./packs/repair"

export const LESSON_DEFS: Record<number, LessonDef> = {
  ...MODULE_1,
  ...MODULE_2,
  ...MODULE_3,
  ...MODULE_4,
  ...MODULE_5,
  ...REPAIR,
}
