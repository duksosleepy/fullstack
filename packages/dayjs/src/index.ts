import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat.js";
import isBetween from "dayjs/plugin/isBetween.js";
import isToday from "dayjs/plugin/isToday.js";
import localizedFormat from "dayjs/plugin/localizedFormat.js";
import relativeTime from "dayjs/plugin/relativeTime.js";
import timezone from "dayjs/plugin/timezone.js";
import toArray from "dayjs/plugin/toArray.js";
import utc from "dayjs/plugin/utc.js";
import minmax from "dayjs/plugin/minMax.js";
import duration from "dayjs/plugin/duration.js";

// Load all plugins
dayjs.extend(customParseFormat);
dayjs.extend(isBetween);
dayjs.extend(isToday);
dayjs.extend(localizedFormat);
dayjs.extend(relativeTime);
dayjs.extend(timezone);
dayjs.extend(toArray);
dayjs.extend(utc);
dayjs.extend(minmax);
dayjs.extend(duration);

// Re-export configured dayjs
export default dayjs;

// Re-export types
export type { Dayjs, ConfigType } from "dayjs";
