// The site itself does not use exceljs; the test workbooks are made with the
// copy that comes with the recorded program.
import { createRequire } from "node:module";
import path from "node:path";
import { programs } from "./apps.mjs";
export default createRequire(path.join(programs, "perestanovshchik/package.json"))("exceljs");
