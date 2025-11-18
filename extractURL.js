import { JSDOM } from "jsdom"

const url = "https://tns4lpgmziiypnxxzel5ss5nyu0nftol.lambda-url.us-east-1.on.aws/challenge"

const response = await fetch(url)
const html = await response.text()

const dom = new JSDOM(html)
const document = dom.window.document

const chars = []

const sections = document.querySelectorAll("section[data-id^='92']")

for (const section of sections) {
    const articles = section.querySelectorAll("article[data-class$='45']")
    for (const article of articles) {
        const divs = article.querySelectorAll("div[data-tag*='78']")
        for (const div of divs) {
            const b = div.querySelector("b.ref[value]")
            if (b) chars.push(b.getAttribute("value"))
        }
    }
}

console.log(chars.join(""))
