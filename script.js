let opss = '';
let oper = false;
const reg = /(\+|-|\*|\/|\^)/gm
const split_r = /(?<=.)(\+|-|\*|\/|\^)/gm
let history = []
let invis = '\xa0'
let decimal_len = 4
let history_len = -10

const nums_container = document.getElementById("nums");
const ops_container = document.getElementById("ops")
const scr = document.getElementById("val")
const last_op = document.getElementById("last_op")
const h = document.getElementById("history")

function calc() {
	if (typeof opss != "string") return;
	const [a, op, b] = opss.split(split_r)
	let res;

	switch (op) {
		case "^":
			res = Math.pow(Number(a), Number(b));
			break
		case "+":
			res = Number(a) + Number(b)
			break
		case "-":
			res = Number(a) - Number(b)
			break
		case "*":
			res = Number(a) * Number(b)
			break
		case "/":
			res = Number(a) / Number(b)
			break
		default:
			break
	}

	last_op.innerHTML = opss
	history = [...history, { last_op: opss, res: res }]
	update_history(history.slice(history_len).reverse())

	if (res % 1 !== 0) {
		res = res.toFixed(decimal_len)
	}

	opss = ''
	update_screen(opss)
	update_screen(res)
	opss = res;
	oper = false;
}

function update_screen(content) {
	if (typeof content === "string") {
		if (oper) return
		if (content.match(reg)) oper = true
	}


	if (content === "." && opss !== '') {
		const parts = opss.split(reg)
		const lastnum = parts[parts.length - 1]

		// if there is a dot already on the expression, check if is before
		// and operator
		if (lastnum.includes(".")) return;
		if (lastnum === "" || lastnum === invis) {
			opss += "0";
		}
	}

	if (content === "=") {
		calc();
		return
	}

	if (content === "AC") {
		opss = invis;
		oper = false;
		scr.innerHTML = opss;
		return
	}

	// remove the invis character that messes up with the regex
	if (opss === invis) opss = ''

	opss += content
	scr.innerHTML = opss;
	if (opss !== '' && typeof opss === "string" && !opss[opss.length - 1].match(reg)) oper = false
}

function update_history(elements) {
	h.innerHTML = ""
	elements.forEach(e => {
		const cur_cont = document.createElement("div")
		cur_cont.classList.add("hs")
		const lop = document.createElement("p")
		lop.classList.add("fg-text")
		const res = document.createElement("p")
		res.classList.add("tl-hs")
		lop.innerHTML = e.last_op
		res.innerHTML = e.res % 1 == 0 ? e.res : e.res.toFixed(decimal_len)
		cur_cont.appendChild(lop)
		cur_cont.appendChild(res)
		h.appendChild(cur_cont)
	});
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
