import { describe, expect, it } from "vitest";

import { Route as HomeRoute } from "@/routes/index";
import { Route as AboutRoute } from "@/routes/about";
import { Route as ContactRoute } from "@/routes/contact";
import { Route as MethodologyRoute } from "@/routes/methodology";
import { Route as RedTeamingRoute } from "@/routes/red-teaming";
import { Route as ServicesRoute } from "@/routes/services";

type HeadResult = {
  meta?: Array<{ property?: string; name?: string; content?: string }>;
  links?: Array<{ rel?: string; href?: string }>;
};

const pages = [
  { name: "Home", route: HomeRoute, url: "https://arabicaiquality.com/" },
  { name: "About", route: AboutRoute, url: "https://arabicaiquality.com/about/" },
  { name: "Contact", route: ContactRoute, url: "https://arabicaiquality.com/contact/" },
  { name: "Methodology", route: MethodologyRoute, url: "https://arabicaiquality.com/methodology/" },
  { name: "Red Teaming", route: RedTeamingRoute, url: "https://arabicaiquality.com/red-teaming/" },
  { name: "Services", route: ServicesRoute, url: "https://arabicaiquality.com/services/" },
];

describe("Canonical page metadata", () => {
  it.each(pages)("gives $name one self-referencing canonical URL", ({ route, url }) => {
    const getHead = route.options.head as unknown as (() => HeadResult) | undefined;
    const head = getHead?.();

    expect(head?.links?.filter((link) => link.rel === "canonical")).toEqual([
      { rel: "canonical", href: url },
    ]);
    expect(head?.meta).toContainEqual({ property: "og:url", content: url });
  });
});
