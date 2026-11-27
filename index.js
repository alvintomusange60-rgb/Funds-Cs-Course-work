// 1. State / Data Array (mirrors your `impressions` array)
const messages = [
    {
        type: "error",
        color: "red",
        text: ""
    }
]

// 2. Single Item HTML Builder (mirrors `ImpressionHTML`)
const MessageHTML = (msg) => {
    return `
    <span style="color: ${msg.color}; font-weight: bold;">
        ${msg.text}
    </span>
    `
}

// 3. Collection HTML Loop (mirrors `ImpressionsHTML`)
const MessagesHTML = () => {
    let output = ""
    messages.forEach(m => {
        output += MessageHTML(m)
    })
    return output
}

// 4. DOM Renderer (mirrors `RenderImpressions`)
const RenderMessage = () => {
    const feedbackEl = document.getElementById("feedbackMessage")
    feedbackEl.innerHTML = MessagesHTML()
}

// 5. Validation & Event Setup on Load (mirrors your `DOMContentLoaded` block)
window.addEventListener("DOMContentLoaded", () => {
    const formEl = document.getElementById("helpForm")
    const issueEl = document.getElementById("issue")

    formEl.addEventListener("submit", (e) => {
        e.preventDefault()

        const issueText = issueEl.value.trim()

        if (issueText.length < 10) {
            const missing = 10 - issueText.length
            messages[0] = {
                type: "error",
                color: "red",
                text: `Issue description is too short. Missing ${missing} character(s).`
            }
        } else {
            messages[0] = {
                type: "success",
                color: "green",
                text: "Valid issue! Ready to submit."
            }
        }

        RenderMessage()
    })
})
