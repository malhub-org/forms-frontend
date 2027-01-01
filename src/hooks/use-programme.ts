import { useEffect, useState } from "react";
import { getProgrammes, Programme, ProgrammeKey } from "@/lib/programmes";

export function useProgramme(key: ProgrammeKey) {
  const [programme, setProgramme] = useState<Programme | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    getProgrammes(controller.signal)
      .then((programmes) =>
        setProgramme(programmes.find((each) => each.key === key) ?? null)
      )
      .catch((error) => {
        if (!controller.signal.aborted) console.error(error);
      });

    return () => controller.abort();
  }, [key]);

  return programme;
}
