"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export function ProfileImage({ alt, ...props }: ImageProps) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  return (
    <>
      {state === "loading" && <span className="image-skeleton skeleton" aria-hidden="true" />}
      <Image
        {...props}
        alt={alt}
        data-state={state}
        onLoad={() => setState("ready")}
        onError={() => setState("error")}
      />
    </>
  );
}
