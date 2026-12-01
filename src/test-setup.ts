import "@testing-library/jest-dom/vitest";

// jsdom has <dialog> but not its modal methods.
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
  this.setAttribute("open", "");
};
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
  this.removeAttribute("open");
  this.dispatchEvent(new Event("close"));
};

// useTina calls postMessage without a target origin, which browsers allow and jsdom rejects.
const postMessage = window.postMessage.bind(window);
window.postMessage = ((message: unknown, targetOrigin: string = "*") => postMessage(message, targetOrigin)) as typeof window.postMessage;
