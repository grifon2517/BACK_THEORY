const yargs = require("yargs");
const { addNote, printNotes, removeNote } = require("./notes.controller");

yargs.command({
  command: "add",
  describe: "Add new note to list",
  builder: {
    title: {
      type: "string",
      describe: "Note title",
      demandOption: true,
    },
  },
  handler({ title }) {
    addNote(title);
  },
});
yargs.command({
  command: "list",
  describe: "print all notes",
  async handler() {
    printNotes();
  },
});
yargs.command({
  command: "remove",
  describe: "remove by id",
  builder: {
    id: {
      type: "string",
      describe: "unique id",
      demandOption: true,
    },
  },
  async handler({ id }) {
    removeNote(id);
  },
});

yargs.parse();
