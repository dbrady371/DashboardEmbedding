console.log("Hello b2s");

const viz = document.getElementById("tableauViz");
let workbook;
let vizActiveSheet;
let dashboard;
let listSheets;

function logWorkbookInformation() {
  // get the workbook
  workbook = viz.workbook;
  console.log(`The workbook name is ${workbook.name}`);
  // get the array of dashboards
  let sheets = workbook.publishedSheetsInfo;
  sheets.forEach((element) => {
    index = element.index;
    console.log(`the sheets with index ${index} is ${element.name}`);
  });
  vizActiveSheet = workbook.activeSheet;
  console.log(`the active sheet is ${vizActiveSheet.name}`);
  //list all the worksheets within this dashboard
  listSheets = vizActiveSheet.worksheets;
  listSheets.forEach((element) => {
    index = element.index;
    worksheetName = element.name;
    console.log(`the worksheet with index ${index} is ${worksheetName}`);
  });
}

const onwButton = document.getElementById("onw");
const clearButton = document.getElementById("clear");
const undoButton = document.getElementById("undo");

function onwFunction() {
  console.log(onwButton.value);
  listSheets.forEach((element) => {
    element.applyFilterAsync("State", ["Washington", "Oregon"], "replace");
  });
}
function clearFunction() {
  console.log(clearButton.value);
  listSheets.forEach((element) => {
    element.clearFilterAsync("State");
  });
}
function undoFunction() {
  console.log(undoButton.value);
  viz.undoAsync();
}

onwButton.addEventListener("click", onwFunction);
clearButton.addEventListener("click", clearFunction);
undoButton.addEventListener("click", undoFunction);
// run function when viz has loaded
viz.addEventListener("firstinteractive", logWorkbookInformation);
