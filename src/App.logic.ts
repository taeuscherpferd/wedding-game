import { open } from "@tauri-apps/plugin-dialog";
import { readTextFile } from "@tauri-apps/plugin-fs";
import Papa from "papaparse";
import { GameQuestionSet } from "./GameTypes";

const BRIDE_NAME = "Bride777-888-222-999";
const GROOM_NAME = "Groom777-888-222-999";
const IGNORED_COLUMNS = ["Timestamp", "What is your name?"];

export class AppLogic {
  static async handleCsvImport(): Promise<Record<number, GameQuestionSet>> {
    const filePath = await open({
      multiple: false,
      directory: false,
      filters: [{ name: "CSV", extensions: ["csv"] }],
    });

    if (!filePath) {
      return {};
    }

    const csvText = await readTextFile(filePath);
    const parsed = Papa.parse<Record<string, string>>(csvText, {
      header: true,
      skipEmptyLines: true,
    });

    const rows = parsed.data;
    const brideRow = rows.find((r) => r["What is your name?"] === BRIDE_NAME);
    const groomRow = rows.find((r) => r["What is your name?"] === GROOM_NAME);

    if (!brideRow || !groomRow) {
      throw new Error("Could not find bride and/or groom rows in the CSV.");
    }

    const communityRows = rows.filter(
      (r) =>
        r["What is your name?"] !== BRIDE_NAME &&
        r["What is your name?"] !== GROOM_NAME
    );

    const questionColumns = parsed.meta.fields?.filter(
      (col) => !IGNORED_COLUMNS.includes(col)
    );

    if (!questionColumns || questionColumns.length === 0) {
      return {};
    }

    const questionSets: Record<number, GameQuestionSet> = {};

    questionColumns.forEach((col, index) => {
      questionSets[index] = {
        question: col,
        brideAnswer: brideRow[col] ?? "",
        groomAnswer: groomRow[col] ?? "",
        communityAnswers: communityRows
          .map((r) => r[col])
          .filter((a) => a !== undefined && a.trim() !== ""),
      };
    });

    return questionSets;
  }
}