"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    leadConnector?: { chatWidget?: { isActive: () => boolean } };
  }
}

export default function LeadTracking() {
  useEffect(() => {
    let observer: MutationObserver | undefined;
    let loaderObserver: MutationObserver | undefined;
    let chatHost: Element | undefined;
    let cancelled = false;
    let wasOpen = false;
    function trackChatState() {
      const label = chatHost?.shadowRoot?.querySelector("#lc_text-widget--btn")?.getAttribute("aria-label");
      const open = window.leadConnector?.chatWidget?.isActive() ?? (label ? label.includes("close") : undefined);
      if (open === undefined || open === wasOpen) return;
      wasOpen = open;
      window.gtag?.("event", open ? "widget-open" : "widget-close", {
        send_to: "G-9YZYJHZGX0", event_category: "Chat", page_path: location.pathname,
      });
    }
    // Support both HighLevel's public API and its current rendered widget shell.
    function bindChat(event?: Event) {
      if (cancelled) return;
      const host = (event as CustomEvent<Element> | undefined)?.detail || document.querySelector("chat-widget");
      if (!(host instanceof Element)) return;
      if (!host.shadowRoot && !window.leadConnector?.chatWidget) return;
      chatHost = host;
      loaderObserver?.disconnect();
      observer?.disconnect();
      observer = new MutationObserver(trackChatState);
      observer.observe(host.shadowRoot || host, { attributes: true, childList: true, subtree: !!host.shadowRoot });
      trackChatState();
    }
    function onClick(event: MouseEvent) {
      const link = event.composedPath().find(node => node instanceof HTMLAnchorElement) as HTMLAnchorElement | undefined;
      const url = link ? new URL(link.href, location.href) : undefined;
      const eventName = url?.protocol === "tel:" ? "phone_click"
        : url?.origin === location.origin && url.pathname === "/contact" && url.searchParams.get("service") === "Free Audit"
          ? "free_audit_click" : undefined;
      if (eventName) window.gtag?.("event", eventName, { send_to: "G-9YZYJHZGX0", page_path: location.pathname });
    }
    document.addEventListener("click", onClick);
    window.addEventListener("LC_chatWidgetLoaded", bindChat);
    if (document.body) {
      loaderObserver = new MutationObserver(() => bindChat());
      loaderObserver.observe(document.body, { childList: true, subtree: true });
    }
    if (typeof customElements !== "undefined") customElements.whenDefined("chat-widget").then(() => bindChat());
    bindChat();
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("LC_chatWidgetLoaded", bindChat);
      observer?.disconnect();
      loaderObserver?.disconnect();
      cancelled = true;
    };
  }, []);
  return null;
}
