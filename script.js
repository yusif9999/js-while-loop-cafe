// Console Based Coffee Shop

let balance = prompt("Please enter your balance:")
let coffee1 = "ESPRESSO"
let coffee2 = "LATTE"
let coffee3 = "FILTER COFFEE"

if (balance === null) {
    alert("Transaction cancelled!")
} else if(balance.trim() === ""){
    alert("Leaving blank spaces is not allowed!")
} else if(isNaN(balance)){
    alert("Entering letters or characters is not allowed!")
} else {
    balance = Number(balance)
    if (balance === 0) {
        alert("You have no funds in your balance. Please top up your balance!")
    } else if(balance < 0){
        alert("You entered a negative value. Please enter a valid balance!")
    } else if(balance >= 1000000){
        alert("You have exceeded your balance limit. Please enter a valid balance!")
    } else {
        let newLine = "\r\n"
        let isContinuing = true
        while(isContinuing){
            let orderSelection = prompt(`Our menu is as follows. Please make a selection:${newLine}1: Espresso (100 TL)${newLine}2: Latte (120 TL)${newLine}3: Filter Coffee (80 TL)${newLine}4: Exit`)
            if (orderSelection === null) {
                alert("Transaction cancelled!")
                isContinuing = false
            } else if(orderSelection.trim() === ""){
                alert("Leaving blank spaces is not allowed!")
            } else if(isNaN(orderSelection)){
                alert("Entering letters or characters is not allowed!")
            } else{
                orderSelection = Number(orderSelection)
                if (!Number.isInteger(orderSelection)) {
                    alert("Entering decimals is not allowed!")
                } else if(orderSelection < 1 || orderSelection > 4){
                    alert("You entered an invalid operation. Please choose between 1 and 4!")
                } else {
                    switch(orderSelection){
                        case 1:
                            if (balance >= 100) {
                                balance -= 100
                                alert(`The coffee you ordered is: ${coffee1}. Your order has been successfully completed. Your remaining balance is: ${balance} TL.`)
                            } else {
                                alert(`Unfortunately, your order for ${coffee1} failed due to insufficient funds! Your current balance is: ${balance} TL, the required balance for a ${coffee1} order is: ${100 - balance} TL. Please increase your balance!`)
                            }
                        break
                        case 2:
                            if (balance >= 120) {
                                balance -= 120
                                alert(`The coffee you ordered is: ${coffee2}. Your order has been successfully completed. Your remaining balance is: ${balance} TL.`)
                            } else {
                                alert(`Unfortunately, your order for ${coffee2} failed due to insufficient funds! Your current balance is: ${balance} TL, the required balance for a ${coffee2} order is: ${120 - balance} TL. Please increase your balance!`)
                            }
                        break
                        case 3:
                            if (balance >= 80) {
                                balance -= 80
                                alert(`The coffee you ordered is: ${coffee3}. Your order has been successfully completed. Your remaining balance is: ${balance} TL.`)
                            } else {
                                alert(`Unfortunately, your order for ${coffee3} failed due to insufficient funds! Your current balance is: ${balance} TL, the required balance for a ${coffee3} order is: ${80 - balance} TL. Please increase your balance!`)
                            }
                        break
                        default:
                            alert("You have logged out. Thank you for choosing us.")
                            isContinuing = false
                    }
                }
            }
        }
    }
}