const checkboxes = document.querySelectorAll('input[type="checkbox"]')

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", (event) => {
    const checkedValues = Array.from(
      document.querySelectorAll('input[type="checkbox"]:checked')
    ).map(checkbox => checkbox.value);

    const articles = document.querySelectorAll('main>a')

    articles.forEach(element => {
      element.hidden = true
    })

    checkedValues.forEach(activated_language => {
      articles.forEach(article => {
        if (article.dataset.language == activated_language) {
          article.hidden = false
        }
      })
    })

  })
})

const checkedValues = Array.from(
  document.querySelectorAll('input[type="checkbox"]:checked')
).map(checkbox => checkbox.value);

const articles = document.querySelectorAll('main>a')

articles.forEach(element => {
  element.hidden = true
})

checkedValues.forEach(activated_language => {
  articles.forEach(article => {
    if (article.dataset.language == activated_language) {
      article.hidden = false
    }
  })
})
