
let opss = '';
let oper = false;
let reg = '/(\+|-|*|\/)/gm'

const nums_container = document.getElementById("nums");
const ops_container = document.getElementById("ops")
const scr = document.getElementById("val")

function update_screen(content) {
	console.log(content.match(reg))

	if (content === "AC") {
		opss = '0';
		oper = false;
		scr.innerHTML = opss;
		return
	}

	opss += content
	scr.innerHTML = opss;
}

function create_num(val) {
	const curr = document.createElement("button");
	curr.classList.add("num")
	curr.addEventListener("click", function() {
		update_screen(val);
	})
	curr.innerHTML = val
	nums_container.appendChild(curr)
}

function create_op(op) {
	const curr = document.createElement("button");
	curr.classList.add("op")
	curr.addEventListener("click", function() {
		update_screen(op);
	})
	curr.innerHTML = op
	ops_container.appendChild(curr)
}

document.addEventListener("DOMContentLoaded", function() {
	create_num("AC")
	create_num("^")
	create_num("%")
	Array.from({ length: 10 }, (_, i) => i).slice(0).reverse().map(el => {
		create_num(el)
	})
	create_num(".")

	Array.from(["/", "*", "-", "+", "="]).map(op => {
		create_op(op)
	})
})
