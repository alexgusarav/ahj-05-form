import Popover from "../Popover";

describe("Popover class", () => {
  let popover;

  beforeEach(() => {
    popover = new Popover();
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  test("should show and remove a popover", () => {
    const element = document.createElement("div");
    document.body.appendChild(element);

    const id = popover.show(element);
    expect(popover.popovers.length).toBe(1);

    expect(document.querySelector(".popover")).toBeTruthy();

    popover.remove(id);
    expect(popover.popovers.length).toBe(0);
    expect(document.querySelector(".popover")).toBeFalsy();
  });
});
