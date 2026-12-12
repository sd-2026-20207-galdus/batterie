const keys = document.querySelectorAll(".key")
window.addEventListener("keydown", playsound)

function playsound(event) {
    const audio = document.querySelector(`audio[data-key="${event.keyCode}"]`)

    const key = document.querySelector(`div[data-key="${event.keyCode}"]`)
    if (!audio) return

    key.classList.add("playing")
    audio.play()
}
keys.forEach(key => key.addEventListener("transitionend", removeTransition))
window.addEventListener("keydown", playsound)

function removeTransition(e) {
    if (e.propertyName !== "transform") return
    e.target.classList.remove
}