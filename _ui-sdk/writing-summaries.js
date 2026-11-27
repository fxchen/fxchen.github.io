import "@ui-sdk/web/toggle";

const toggle = document.querySelector("[data-summary-toggle]");
const summaries = document.querySelectorAll("[data-writing-summary]");

if (toggle && summaries.length) {
  const update = (pressed) => {
    for (const summary of summaries) {
      summary.hidden = !pressed;
    }
  };
  toggle.addEventListener("pressedchange", (event) => update(event.detail.value));
  update(toggle.pressed);
  toggle.hidden = false;
}
