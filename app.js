/**
 * Lab Activity 3 — Kanban Board
 * Fill in the TODO sections. Keep UI updates flowing through render().
 */

const state = {
	tasks: [
		{ id: "t1", title: "Read the lab README", status: "todo" },
		{ id: "t2", title: "Implement render()", status: "doing" },
		{ id: "t3", title: "Demo add / move / edit / delete", status: "done" },
	],
};

const STATUSES = ["todo", "doing", "done"];

function uid() {
	return `t${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

/**
 * Paint every task into the correct column from state.tasks.
 * Also update the count badges ([data-count="todo|doing|done"]).
 */

function render() {
	// TODO 1: Clear each column
	STATUSES.forEach((status) => {
		const column = document.querySelector(
			`[data-column-body="${status}"]`
		);

		if (column) {
			column.innerHTML = "";
		}
	});

	// TODO 2: Create and append cards
	state.tasks.forEach((task) => {
		const card = document.createElement("div");
		card.className = "card";

		// Task title
		const title = document.createElement("h3");
		title.textContent = task.title;
		card.appendChild(title);

		// Actions container
		const actions = document.createElement("div");
		actions.className = "card-actions";

		// Move buttons
		STATUSES.forEach((status) => {
			if (status === task.status) return;

			const button = document.createElement("button");

			button.type = "button";
			button.dataset.action = "move";
			button.dataset.id = task.id;
			button.dataset.status = status;

			if (status === "todo") {
				button.textContent = "→ To Do";
			} else if (status === "doing") {
				button.textContent = "→ Doing";
			} else {
				button.textContent = "→ Done";
			}

			actions.appendChild(button);
		});

		// Edit button
		const editButton = document.createElement("button");

		editButton.type = "button";
		editButton.dataset.action = "edit";
		editButton.dataset.id = task.id;
		editButton.textContent = "Edit";

		actions.appendChild(editButton);

		// Delete button
		const deleteButton = document.createElement("button");

		deleteButton.type = "button";
		deleteButton.dataset.action = "delete";
		deleteButton.dataset.id = task.id;
		deleteButton.textContent = "Delete";

		actions.appendChild(deleteButton);

		// Add actions to card
		card.appendChild(actions);

		// Find the correct column
		const column = document.querySelector(
			`[data-column-body="${task.status}"]`
		);

		// Add card to the correct column
		if (column) {
			column.appendChild(card);
		}
	});

	// TODO 3: Show empty message
	STATUSES.forEach((status) => {
		const column = document.querySelector(
			`[data-column-body="${status}"]`
		);

		if (column && column.children.length === 0) {
			const empty = document.createElement("p");

			empty.className = "empty";
			empty.textContent = "No tasks";

			column.appendChild(empty);
		}
	});

	// TODO 4: Update count badges
	STATUSES.forEach((status) => {
		const count = state.tasks.filter(
			(task) => task.status === status
		).length;

		const badge = document.querySelector(
			`[data-count="${status}"]`
		);

		if (badge) {
			badge.textContent = count;
		}
	});
}

function addTask(title) {
	state.tasks.push({
		id: uid(),
		title: title.trim(),
		status: "todo",
	});
}

function moveTask(id, status) {
	const task = state.tasks.find((task) => task.id === id);

	if (!task) return;

	if (!STATUSES.includes(status)) return;

	task.status = status;
}

function editTask(id, title) {
	const newTitle = title.trim();

	if (!newTitle) return;

	const task = state.tasks.find((task) => task.id === id);

	if (!task) return;

	task.title = newTitle;
}

function deleteTask(id) {
	const confirmed = confirm("Delete this task?");

	if (!confirmed) return;

	state.tasks = state.tasks.filter(
		(task) => task.id !== id
	);
}

function init() {
	const form = document.querySelector("#task-form");
	const board = document.querySelector("#board");

	form?.addEventListener("submit", (e) => {
		e.preventDefault();

		const input = document.querySelector("#task-title");
		const title = input?.value.trim();

		if (!title) return;

		addTask(title);

		input.value = "";

		render();

		input.focus();
	});

	// Event delegation:
	// One listener handles all card buttons.
	board?.addEventListener("click", (e) => {
		const btn = e.target.closest("button[data-action]");

		if (!btn) return;

		const { action, id, status } = btn.dataset;

		if (action === "move") {
			moveTask(id, status);
			render();
		}

		if (action === "edit") {
			const task = state.tasks.find(
				(task) => task.id === id
			);

			if (!task) return;

			const newTitle = prompt(
				"Enter a new title:",
				task.title
			);

			if (newTitle === null) return;

			if (!newTitle.trim()) return;

			editTask(id, newTitle);
			render();
		}

		if (action === "delete") {
			deleteTask(id);
			render();
		}
	});
	render();
}

document.addEventListener("DOMContentLoaded", init);