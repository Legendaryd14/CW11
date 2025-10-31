import { El } from "../../utils/utils";

export function CheckBox() {
  return El({
    element: "div",
    className:
      "max-w-full h-auto border-2 p-3 m-3.5 flex gap-2 items-center justify-around",
    children: [
      El({
        element: "div",
        className: "flex  gap-2",
        innerText: "local:",
        children: [
          El({
            element: "div",
            id: "local",
          }),
        ],
      }),
      El({
        element: "div",
        className: "flex gap-2",
        innerText: "session:",
        children: [
          El({
            element: "div",
            id: "sessin",
          }),
        ],
      }),
    ],
  });
}
