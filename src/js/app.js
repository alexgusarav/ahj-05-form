import Popover from "./Popover";

const popoverFactory = new Popover();
let actualPopovers = [];

const container = document.querySelector(".container");

const onClick = (e) => {
  const { target } = e;

  if (target.classList.contains("btn")) {
    const matchingPopover = actualPopovers.find(
      (popover) => popover.name === target.name,
    );

    if (matchingPopover) {
      // Поповер уже существует, поэтому закрываем его
      popoverFactory.remove(matchingPopover.id);
      actualPopovers = actualPopovers.filter(
        (popover) => popover.id !== matchingPopover.id,
      );
    } else {
      // Поповер еще не существует, поэтому создаем его
      actualPopovers.push({
        name: target.name,
        id: popoverFactory.show(target),
      });
    }
  }
};

window.addEventListener("click", onClick);

const button = document.createElement("button");
button.type = "button";
button.innerHTML = "Click to toggle popover";
button.classList.add("btn", "btn-lg", "btn-danger");

const tasks = container.querySelector(".task");
tasks.appendChild(button);
