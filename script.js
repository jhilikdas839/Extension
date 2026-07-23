let jokes = document.querySelector(".jokes")

const getJokes = async () => {
    const res = await fetch("https://icanhazdadjoke.com/slack");
    const finalData = await res.json();

    jokes.innerHTML = finalData.attachments[0].text

}

getJokes();