import { uniqueInPlaceStep } from "./ALGO/uniqueInPlaceStep.mjs";
import { renderArray } from "./UI/renderArray.mjs";
import { createLogger } from "./UI/logger.mjs";
import { ANIM_SPEED } from "./CONFIG/anim.mjs";
import { sleep } from "./UTILS/wait.mjs";
import { toIds } from "./UTILS/convert.mjs";

const btnStart = document.querySelector("#start");
const btnRun = document.querySelector("#run");
const btnNext = document.querySelector("#next-step");
const arrayContainer = document.querySelector("#array");
const sidebar = document.querySelector("#sidebar");

const logger = createLogger(sidebar);

let iterator = null;

btnStart.addEventListener("click", async () => {
  const response = await fetch("./data.json");
  const data = await response.json();

  iterator = uniqueInPlaceStep([...data]);

  logger.clear();

  // On avance d'une étape pour afficher l'état initial
  const first = iterator.next();
    if (!first.done) {
    const s = first.value;
    renderArray(arrayContainer, toIds(s.arr));
    logger.info("Algorithme initialisé");
  }
});

btnNext.addEventListener("click", () => {
  if (!iterator) return;

  const step = iterator.next();
  if (step.done) return;

  const s = step.value;

  switch (s.type) {
    case "info":
      logger.info(s.message);
      break;

    case "compare":
      logger.compare(s.message);
      renderArray(arrayContainer, toIds(s.arr), s.i, s.j);
      break;

    case "delete":
      logger.delete(s.message);
      renderArray(arrayContainer, toIds(s.arr), s.i, s.j, s.j);
      break;

    case "afterDelete":
      renderArray(arrayContainer, toIds(s.arr), s.i);
      break;

    case "end":
      logger.success(s.message);
      renderArray(arrayContainer, toIds(s.arr));
      break;
  }
});

// Auto-run: initialize if needed and run through all steps with a small delay
btnRun.addEventListener("click", async () => {
  if (!iterator) {
    const response = await fetch("./data.json");
    const data = await response.json();

    iterator = uniqueInPlaceStep([...data]);

    logger.clear();

    const first = iterator.next();
    if (!first.done) {
      const s = first.value;
      renderArray(arrayContainer, toIds(s.arr));
      logger.info("Algorithme initialisé");
    }
  }

  // disable controls while auto-running
  btnRun.disabled = true;
  btnStart.disabled = true;
  btnNext.disabled = true;

  try {
    while (true) {
      const step = iterator.next();
      if (step.done) break;

      const s = step.value;

      switch (s.type) {
        case "info":
          logger.info(s.message);
          break;

        case "compare":
          logger.compare(s.message);
          renderArray(arrayContainer, toIds(s.arr), s.i, s.j);
          break;

        case "delete":
          logger.delete(s.message);
          renderArray(arrayContainer, toIds(s.arr), s.i, s.j, s.j);
          break;

        case "afterDelete":
          renderArray(arrayContainer, toIds(s.arr), s.i);
          break;

        case "end":
          logger.success(s.message);
          renderArray(arrayContainer, toIds(s.arr));
          break;
      }

      await sleep(ANIM_SPEED);
    }
  } finally {
    btnRun.disabled = false;
    btnStart.disabled = false;
    btnNext.disabled = false;
  }
});
