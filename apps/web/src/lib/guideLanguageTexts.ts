/**
 * Build-only guide page chrome strings (navigation, search, print view) for each language.
 * Imported by `scripts/build-guide.mjs` and tests; client code must not import this module so
 * these strings stay out of the browser bundle.
 *
 * Keep it to what Node can run as it stands: types and constants, nothing else.
 */
import type { Language } from "./languages";

/** The words of a guide page that are not chapter text, in the language of the page. */
export type GuideStrings = {
  site: string;
  home: string;
  openEditor: string;
  backToEditor: string;
  editorElsewhere: string;
  chapters: string;
  onThisPage: string;
  previous: string;
  next: string;
  overviewLead: string;
  sourceNote: string;
  forum: string;
  /** Said at the top of a chapter that is not translated yet and shows its English text. */
  notTranslated: string;
  /** The label of the language menu on a guide page. */
  languageMenu: string;
  /** The search box at the top of a guide page: what it is called and what it says when nothing matches. */
  search: string;
  searchNothing: string;
  /** The link to the page with every chapter in a row, and what that page says (for printing the guide). */
  printAll: string;
  printAllTitle: string;
  printAllLead: string;
  printContents: string;
  printButton: string;
};

export const GUIDE_LANGUAGE_TEXTS: Readonly<Record<Language, GuideStrings>> = {
  en: {
    site: "layerling user guide",
    home: "User guide",
    openEditor: "Open the editor",
    backToEditor: "Back to the editor",
    editorElsewhere: "The editor is already open in another tab - just switch to it.",
    chapters: "Chapters",
    onThisPage: "On this page",
    previous: "Previous chapter",
    next: "Next chapter",
    overviewLead: "Everything layerling can do, step by step. The pictures are taken from the running program and are renewed with every version.",
    sourceNote: "This guide grows with the program. If something is missing or wrong, tell us in the",
    forum: "discussions",
    notTranslated: "This chapter is not translated into your language yet. The English text follows.",
    languageMenu: "Language",
    search: "Search the guide",
    searchNothing: "Nothing found.",
    printAll: "Whole guide, to print",
    printAllTitle: "The whole guide on one page",
    printAllLead: "Every chapter one after the other, to print or to save as a PDF: press Ctrl+P and switch off \"Headers and footers\" in the print settings. To print only a part, choose its page numbers there.",
    printContents: "Contents",
    printButton: "Print",
  },
};
