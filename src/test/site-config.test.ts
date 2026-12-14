import { describe, expect, it } from "vitest";
import { siteConfig } from "../lib/site-config";
describe("Professional contact information", () => {
  it("sends quote requests to the supplied WhatsApp number", () => {
    expect(siteConfig.whatsappNumber).toBe("5511913304500");
    expect(siteConfig.whatsappDisplayNumber).toBe("(11) 91330-4500");
    expect(new URL(siteConfig.whatsappUrl).pathname).toBe("/5511913304500");
  });
  it("uses São Paulo as the service region", () => {
    expect(siteConfig.region).toBe("São Paulo");
  });
  it("links to the supplied Instagram profile", () => {
    expect(siteConfig.instagramUrl).toBe("https://www.instagram.com/josue_vinilico.e.laminados/");
  });
});
