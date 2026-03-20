import { keyOf, display } from "../UTILS/convert.mjs";

export function* uniqueInPlaceStep(arr) {
  // Étape initiale
  yield { type: "start", arr: [...arr] };

  let cur = arr.length;

  while (--cur) {
    yield {
      type: "info",
      message: `cur = ${cur}, student = ${display(arr[cur])}`,
      cur,
    };

    for (let i = 0; i < cur; i++) {
      yield {
        type: "compare",
        i,
        j: cur,
        arr: [...arr],
        message: `Comparaison arr[${i}] (${display(arr[i])}) avec arr[${cur}] (${display(arr[cur])})`,
      };

      if (keyOf(arr[i]) === keyOf(arr[cur])) {
        yield {
          type: "delete",
          i,
          j: cur,
          arr: [...arr],
          message: `Doublon trouvé : ${display(arr[cur])} → suppression`,
        };

        arr.splice(cur, 1);

        yield {
          type: "afterDelete",
          i,
          arr: [...arr],
        };

        break;
      }
    }
  }

  yield { type: "end", arr: [...arr], message: "Fin de l'algorithme" };
}
