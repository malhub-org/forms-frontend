import { useEffect, useState } from "react";
import { getProgrammes, Programme, ProgrammeKey } from "@/lib/programmes";

export function useProgramme(key: ProgrammeKey) {
  const [programme, setProgramme] = useState<Programme | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    getProgrammes(controller.signal)
      .then((programmes) =>
        setProgramme(programmes.find((each) => each.key === key) ?? null)
      )
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });

    return () => controller.abort();
  }, [key]);

  return { programme, failed };
}
