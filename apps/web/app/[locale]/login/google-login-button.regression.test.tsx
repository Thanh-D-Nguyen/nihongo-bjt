// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ router: { replace: vi.fn() }, reload: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => mocks.router }));
vi.mock("../../../lib/go-auth-provider", () => ({ useGoAuth: () => ({ reload: mocks.reload }) }));
it("shows the Google control loading until the provider renders it", async () => {
 vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
 vi.stubEnv("NEXT_PUBLIC_GOOGLE_OAUTH_CLIENT_ID", "test-client");
 vi.resetModules();
 const { GoogleLoginButton } = await import("./google-login-button");
 const host = document.createElement("div");
 document.body.appendChild(host);
 const root = createRoot(host);
 try {
  await act(async () => root.render(<GoogleLoginButton locale="vi" destination="/vi" label="Google sign-in" onError={() => {}} />));
  expect(host.querySelector('[aria-busy="true"]')).not.toBeNull();
  expect(host.querySelector("button:disabled")?.textContent).toContain("Google sign-in");
  const renderButton = vi.fn((target: HTMLElement) => { target.textContent = "Provider button"; });
  Object.defineProperty(window, "google", { configurable: true, value: { accounts: { id: { initialize: vi.fn(), renderButton } } } });
  await act(async () => { document.getElementById("google-identity-services")?.dispatchEvent(new Event("load")); });
  expect(renderButton).toHaveBeenCalledOnce();
  expect(host.querySelector('[aria-busy="false"]')).not.toBeNull();
  expect(host.querySelector("button:disabled")).toBeNull();
 } finally {
  await act(async () => root.unmount());
  host.remove();
  document.getElementById("google-identity-services")?.remove();
  Reflect.deleteProperty(window, "google");
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
 }
});

it("passes filled_black to Google Identity Services in dark mode and re-renders on theme toggle", async () => {
 vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
 vi.stubEnv("NEXT_PUBLIC_GOOGLE_OAUTH_CLIENT_ID", "test-client");
 vi.resetModules();
 document.documentElement.classList.add("dark");
 document.documentElement.setAttribute("data-theme", "dark");
 const renderButton = vi.fn((target: HTMLElement) => { target.textContent = "Provider button"; });
 Object.defineProperty(window, "google", { configurable: true, value: { accounts: { id: { initialize: vi.fn(), renderButton } } } });
 const { GoogleLoginButton } = await import("./google-login-button");
 const host = document.createElement("div");
 document.body.appendChild(host);
 const root = createRoot(host);
 try {
  await act(async () => root.render(<GoogleLoginButton locale="vi" destination="/vi" label="Google sign-in" onError={() => {}} />));
  expect(renderButton, "Google button must use filled_black theme in dark mode").toHaveBeenCalledWith(
   expect.any(HTMLElement),
   expect.objectContaining({ theme: "filled_black" })
  );

  await act(async () => {
   document.documentElement.classList.remove("dark");
   document.documentElement.setAttribute("data-theme", "light");
   await Promise.resolve();
  });
  expect(renderButton, "Google button must switch back to outline theme in light mode").toHaveBeenLastCalledWith(
   expect.any(HTMLElement),
   expect.objectContaining({ theme: "outline" })
  );
 } finally {
  await act(async () => root.unmount());
  host.remove();
  document.documentElement.classList.remove("dark");
  document.documentElement.removeAttribute("data-theme");
  document.getElementById("google-identity-services")?.remove();
  Reflect.deleteProperty(window, "google");
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
 }
});

it("#28 loads Google's button script in the page language", async () => {
 vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
 vi.stubEnv("NEXT_PUBLIC_GOOGLE_OAUTH_CLIENT_ID", "test-client");
 vi.resetModules();
 Reflect.deleteProperty(window, "google");
 document.getElementById("google-identity-services")?.remove();
 const { GoogleLoginButton } = await import("./google-login-button");
 const host = document.createElement("div");
 document.body.appendChild(host);
 const root = createRoot(host);
 try {
  await act(async () => root.render(<GoogleLoginButton locale="ja" destination="/ja" label="Google" onError={() => {}} />));
  const script = document.getElementById("google-identity-services") as HTMLScriptElement | null;
  expect(script?.src).toBe("https://accounts.google.com/gsi/client?hl=ja");
 } finally {
  await act(async () => root.unmount());
  host.remove();
  document.getElementById("google-identity-services")?.remove();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
 }
});
