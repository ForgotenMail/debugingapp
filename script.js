// Adds a new task
function LoadSchool() {
  addTask("Do Homework ");
  addTask("Find A Girlfriend");
  addTask("Talk to Parents about failing english");
}

function LoadGroceries() {
  addTask("Go To store");
  addTask("Get Lettuce");
  addTask("Get another girlfriend");
}

function LoadWork() {
  addTask("Stop Hitting on Secretary");
  addTask("Stop Hitting on Boss");
  addTask("Start hitting on some coworkers");
  addTask("Find Yet Another Girlfriend");

}

function addTask(taskText) {
    let text;

      // If text passed in directly
      if (taskText) {

        text = taskText;

      } else {

        // Otherwise read from input box
        const input =
          document.getElementById("taskInput");

        text = input.value.trim();

        input.value = "";
      }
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
  const input =
  document.getElementById("taskInput");

  input.value = "";
}
