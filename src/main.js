import { CheckBox } from "./components/checkBox/checkbox";
import { Form, remove } from "./components/form/form";
import "./style/style.css";
import { render } from "./utils/render";

document.getElementById("app").append(Form(), CheckBox());
render();
remove();
