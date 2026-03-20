import { wait } from "../UTILS/wait.mjs";
import { ANIM_SPEED } from "../CONFIG/anim.mjs";

export async function uniqueInPlace(arr, render, logger) {
  logger.clear();
  logger.info("Début de l'algorithme");

  render(arr);

  for (let i = 0; i < arr.length; i++) {
    logger.info(`i = ${i}, valeur = ${arr[i]}`);

    for (let j = i + 1; j < arr.length; j++) {
      logger.compare(
        `Comparaison arr[${i}] (${arr[i]}) avec arr[${j}] (${arr[j]})`,
      );

      render(arr, i, j);
      await wait(ANIM_SPEED);

      if (arr[i] === arr[j]) {
        logger.delete(`Doublon trouvé : ${arr[j]} → suppression`);

        render(arr, i, j, j);
        await wait(ANIM_SPEED);

        arr.splice(j, 1);
        j--;

        render(arr, i);
        await wait(ANIM_SPEED);
      }
    }
  }

  logger.success("Fin de l'algorithme");
  render(arr);
}
