import { El } from "./utils";
export function render() {
  if (document.cookie) {
    document.getElementById("app").innerHTML = "";
    document.getElementById("app").append(
      El({
        element: "div",
        className: "h-screen w-full flex justify-center items-center text-9xl",
        innerText: `welcome ${localStorage.getItem("username")}`,
      })
    );
  }
}
