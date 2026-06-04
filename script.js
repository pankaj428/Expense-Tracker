const add_btn = document.querySelector(".add-btn")

const form = document.getElementById("expenseForm")

const descriptionInput = document.getElementById("description")

const amountInput = document.getElementById("amount")

const typeInput = document.getElementById("type")

const transactionList = document.getElementById("transactionList")

const balance = document.getElementById("balance");

const income = document.getElementById("income");

const expense = document.getElementById("expense");

// transaction ko store karna 

let transaction = []


const saveddata = localStorage.getItem("transactions")

if (saveddata) {
    transaction = JSON.parse(saveddata)
}


renderTransaction()





// form submit 

form.addEventListener("submit", (e) => {

    e.preventDefault()

    const description = descriptionInput.value

    const amount = amountInput.value

    const type = typeInput.value



    // empty transaction ko rokne ke liye
    if (description == "" || amount == "") {
        alert("please enter values")
        return;
    }

    // object me values ko store karna 

    const newtransaction = {

        id: Date.now(),
        description: description,
        amount: Number(amount),
        type: type

    };

    transaction.push(newtransaction)

    localStorage.setItem("transactions", JSON.stringify(transaction))

    renderTransaction()

    // console.log(transaction)

    // fields ko empty karna 

    descriptionInput.value = ""
    amountInput.value = ""
})


// dynamically data show karna 

function renderTransaction() {

    transactionList.innerHTML = ""


    transaction.forEach((e) => {

        const div = document.createElement("div")
        div.classList.add("transaction")
        div.classList.add(e.type)

        div.innerHTML += `<div class="transaction-left">

                    <div class="transaction-icon">
                        <i class="bi bi-briefcase-fill"></i>
                    </div>

                    <div>

                        <h3>${e.description}</h3>

                        </div>

                </div>

                <div class="transaction-right">

                    <span class="${e.type}-amount">
                         ₹${e.amount}
                    </span>

                    <button class="delete-btn" data-id="${e.id}">
                        <i class="bi bi-trash-fill"></i>
                    </button>

                </div>`


        transactionList.appendChild(div)

    })

    updateUI()

}


function updateUI() {

    let totalIncome = 0
    let tottalExpense = 0

    transaction.forEach(e => {

        if (e.type == "income") {
            totalIncome += e.amount

        }
        else {
            tottalExpense += e.amount

        }
    });

    income.textContent = `₹${totalIncome}`
    expense.textContent = `₹${tottalExpense}`
    balance.textContent = totalIncome - tottalExpense
}



transactionList.addEventListener("click", (e) => {
    if (e.target.closest(".delete-btn")) {


        const btn = e.target.closest(".delete-btn")
        const id = Number(btn.dataset.id)

        // filter lagana
        transaction = transaction.filter((e) => { return e.id !== id })

        // localStorage ko update karna 
        localStorage.setItem("transactions", JSON.stringify(transaction))

        // Ui ko fir se update karna 

        renderTransaction()
    }

})

updateUI()

// dark mode toggle function 

const themebtn = document.querySelector(".theme-btn")

themebtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode")
})


