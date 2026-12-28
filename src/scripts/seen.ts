// Marks an element with "seen" the first time it comes into view,
// so CSS can play its entrance once.
export function watchSeen() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("seen")
        observer.unobserve(entry.target)
      }
    },
    // Well inside the screen, not at its very edge
    { rootMargin: "-12% 0px -12% 0px" }
  )
  document.querySelectorAll("[data-seen]:not(.seen)").forEach((element) => observer.observe(element))
}
