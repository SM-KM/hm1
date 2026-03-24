const nums_container = document.getElementById("nums");
const ops_container = document.getElementById("ops")

function create_num(val) {
	const curr = document.createElement("button");
	curr.classList.add("num")
	curr.addEventListener("onclick", console.log("clicked"))
	curr.innerHTML = val
	nums_container.appendChild(curr)
}

function create_op(op) {
	const curr = document.createElement("button");
	curr.classList.add("op")
	curr.innerHTML = op
	ops_container.appendChild(curr)
}

document.addEventListener("DOMContentLoaded", function() {
	create_num("AC")
	create_num("+/-")
	create_num("%")
	Array.from({ length: 10 }, (_, i) => i).slice(0).reverse().map(el => {
		create_num(el)
	})
	create_num(".")

	Array.from(["/", "*", "-", "+", "="]).map(op => {
		create_op(op)
	})

})
