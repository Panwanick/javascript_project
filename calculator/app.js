const numberButtons = document.querySelectorAll('[data-number]')
const operationButtons = document.querySelectorAll('[data-operand]')
const equalButtons = document.querySelector('[data-equal]')
const deleteButtons = document.querySelector('[data-delete]')
const allClearButtons = document.querySelector('[data-all-clear]')

const currentScreenTextElement = document.querySelector('[data-operand-current]')
const previousScreenTextElement = document.querySelector('[data-operand-prevoius]')

class Calculator{
    constructor(currentScreenTextElement,previousScreenTextElement){
        this.currentScreenTextElement = currentScreenTextElement
        this.previousScreenTextElement = previousScreenTextElement
        this.clear()
    }

    clear(){
        this.currentOperand = ''
        this.previousOperand = ''
        this.operation = null
    }

    delete(){
        this.currentOperand = this.currentOperand.toString().slice(0,-1)
    }

    appendNumber(number){
        if (number === '.' && this.currentOperand.include('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString()
    }

    flushOperator(operation){
        if (this.currentOperand === '') return;
        if (this.currentOperand !== ''){
            this.compute()
        }
        this.operation = operation
        this.previousOperand = this.currentOperand
        this.currentOperand = ''
    }

    compute(){
        let compulation;
        const prevoius = parseFloat(this.previousOperand)
        const current = parseFloat(this.currentOperand)

        if (isNaN(prevoius) || isNaN(current)) return;
        switch (this.operation){
            case "+": compulation = prevoius + current; break;
            case "-": compulation = prevoius - current; break;
            case "x": compulation = prevoius * current; break;
            case "/": compulation = prevoius / current; break;
            default: return;
        }

        this.currentOperand = compulation
        this.previousOperand = ''
        this.operation = undefined
    }

    updateDisplay(){
        this.currentScreenTextElement.innerText = this.currentOperand
        if (this.operation != null){
            this.previousScreenTextElement.innerText = `${this.previousOperand} ${this.operation}`
        }
    }
}

const calculator = new Calculator(
    currentScreenTextElement,
    previousScreenTextElement   
)

numberButtons.forEach(button =>{
    button.addEventListener("click",() =>{
        calculator.appendNumber(button.innerText);
        calculator.updateDisplay();
    })
})

operationButtons.forEach(button =>{
    button.addEventListener("click",() =>{
        calculator.flushOperator(button.innerText);
        calculator.updateDisplay();
    })
})

equalButtons.addEventListener("click",() =>{
    calculator.compute();
    calculator.updateDisplay();
})

allClearButtons.addEventListener("click",() =>{
    calculator.clear()
    calculator.updateDisplay()
})

deleteButtons.addEventListener("click",() =>{
    calculator.delete()
    calculator.updateDisplay()
})