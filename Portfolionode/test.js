import { JSDOM } from "jsdom";
const docUrl =
  "https://docs.google.com/document/d/e/2PACX-1vRPzbNQcx5UriHSbZ-9vmsTow_R6RRe7eyAU60xIF9Dlz-vaHiHNO2TKgDi7jy4ZpTpNqM7EvEcfr_p/pub";
getInfo(docUrl);
async function getInfo(docUrl) {
  const result = await fetch(docUrl);
  const details = await result.text();
  const coords = [];
  const element = new JSDOM(details);
  const text = element.window.document;
  const table = text.querySelectorAll("table");
  table.forEach((row, index) => {
    const columnName = Array.from(row.querySelectorAll("td p")).map((cell) =>
      cell.textContent.trim()
    );
    for (var i = 3; i < columnName.length; i += 3) {
      const x = columnName[i];
      const charc = columnName[i + 1];
      const y = columnName[i + 2];
      coords.push({ x, y, charc });
    }

    const xlen = Math.max(...coords.map((c) => c.x));
    const ylen = Math.max(...coords.map((c) => c.y));

    for (let y = ylen; y >= 0; y--) {
      let space = "";
      for (let x = 0; x <= xlen; x++) {
        const cl = coords.find((c) => Number(c.x) === x && Number(c.y) == y);
        space += cl ? cl.charc : " ";
      }
      console.log(space);
    }
  });
}
