// Adds a new task
function addTask() {

  // Finds the text input
  const input =
    document.getElementById("taskInput");

  // Gets the text the user typed
  const text =
    input.value.trim();

  // Stops empty tasks
  if (text === "") return;

  // Creates a new <li> element
  const li =
    document.createElement("li");

  // Inserts HTML inside the task
  li.innerHTML = `

    <div class="task-left">

      <input type="checkbox">

      <span>${text}</span>

    </div>

    <button class="delete-btn">
      Delete
    </button>

  `;

  // Finds checkbox inside task
  const checkbox =
    li.querySelector("input");

  // Finds text span inside task
  const span =
    li.querySelector("span");

  // Runs when checkbox changes
  checkbox.addEventListener("change", () => {

    // Adds/removes completed class
    span.classList.toggle("completed");

  });

  // Finds delete button
  const deleteButton =
    li.querySelector(".delete-btn");

  // Runs when delete button clicked
  deleteButton.addEventListener("click", () => {

    // Removes task from page
    li.remove();

  });

  // Adds task to the list
  document
    .getElementById("taskList")
    .appendChild(li);

  // Clears the input box
  input.value = "";
}
