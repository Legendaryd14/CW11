import { El } from "../../utils/utils";

export function Form() {
  return El({
    element: "div",
    className:
      "flex flex-col gap-6 p-8 border border-[#282A36] shadow-md w-3xl h-auto mx-auto mt-20 rounded-md",
    children: [
      El({
        element: "input",
        className: "border border-[#282A36] rounded-md shadow-md p-3",
        placeholder: "Enter Your Username",
        type: "text",
        id: "username",
      }),
      El({
        element: "input",
        className: "border border-[#282A36] rounded-md shadow-md p-3",
        placeholder: "Enter Your Password",
        type: "password",
        id: "password",
      }),
      El({
        element: "div",
        className: "flex flex-row-reverse gap-2 justify-end p-2",
        children: [
          El({
            element: "input",
            className: "",
            type: "checkbox",
            id: "checkbox",
          }),
          El({
            element: "span",
            innerText: "Remember me",
          }),
        ],
      }),

      El({
        element: "button",
        className:
          "bg-blue-500 w-full py-5 rounded-md text-amber-50 shadow-md hover:bg-blue-800",
        innerText: "submit",
        type: "submit",
        eventListener: [
          {
            event: "click",
            callback: submit,
          },
        ],
      }),
      El({
        element: "button",
        className:
          "bg-blue-500 w-full py-5 rounded-md text-amber-50 shadow-md hover:bg-blue-800",
        innerText: "Log Out",
        id: "logOut",
        type: "button",
      }),
    ],
  });
}

function setCookie(name, time, value) {
  const expire = new Date(Date.now() + time * 60 * 1000).toUTCString();
  document.cookie = `${name}=${value}; expires=${expire}; path=/`;
}

async function submit() {
  const checkbox = document.getElementById("checkbox");
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
    try {
    const response = await fetch(
      "https://6904992a6b8dabde49645d9a.mockapi.io/login/user/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      }
    );
    console.log(response);
    if (!response.ok) throw new Error();
    await response.json();
  } catch (e) {
    console.log(e);
    return;
  }
  if (checkbox.checked) {
    localStorage.setItem("username", username);
  } else {
    sessionStorage.setItem("username", username);
  }
  setCookie("isLoggedin", 1, "true");
  document.getElementById("local").innerText = localStorage.getItem("username")
    ? localStorage.getItem("username")
    : "nothing";
  document.getElementById("sessin").innerText = sessionStorage.getItem(
    "username"
  )
    ? sessionStorage.getItem("username")
    : "nothing";
  remove();
}

async function getUser(){
  try {
    const response = await fetch(
      "https://6904992a6b8dabde49645d9a.mockapi.io/login/user"
    );
    if (!response.ok) throw new Error();
    const data = await response.json()
    console.log(data);
    return data
  } catch (error) {
    console.log(error);
    return []
  }
}
getUser();








export function remove() {
  const btnLOgOut = document.getElementById("logOut");

  const hasUser =
    localStorage.getItem("username") || sessionStorage.getItem("username");
  if (!hasUser) {
    btnLOgOut.style.display = "none";
  } else {
    btnLOgOut.style.display = "block";
  }

  btnLOgOut.addEventListener("click", () => {
    localStorage.clear();
    sessionStorage.clear();
    document.cookie =
      "isLoggedin=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    location.reload();
  });
}
