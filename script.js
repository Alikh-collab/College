// Глобальные переменные
let currentUser = null
let matrixCanvas = null
let matrixCtx = null
let matrixColumns = []
const matrixSymbols =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюя"

// Инициализация при загрузке страницы
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
  setupNavigation()
  checkAuthStatus()
  addAnimations()
  initMatrixBackground()
  initTypingEffects()
  initTerminalEffects()
})

// Инициализация приложения
function initializeApp() {
  // Проверяем localStorage на наличие пользователей
  if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify([]))
  }

  if (!localStorage.getItem("applications")) {
    localStorage.setItem("applications", JSON.stringify([]))
  }

  // Устанавливаем активную страницу в навигации
  setActiveNavItem()
}

// Настройка навигации
function setupNavigation() {
  const hamburger = document.querySelector(".hamburger")
  const navMenu = document.querySelector(".nav-menu")

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active")
    })

    // Закрытие меню при клике на ссылку
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active")
      })
    })
  }
}

// Установка активного элемента навигации
function setActiveNavItem() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html"
  const navLinks = document.querySelectorAll(".nav-link")

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (
      link.getAttribute("href") === currentPage ||
      (currentPage === "" && link.getAttribute("href") === "index.html")
    ) {
      link.classList.add("active")
    }
  })
}

// Проверка статуса авторизации
function checkAuthStatus() {
  const user = localStorage.getItem("currentUser")
  if (user) {
    currentUser = JSON.parse(user)
    updateAuthUI()
  }
}

// Обновление UI авторизации
function updateAuthUI() {
  const authLinks = document.querySelectorAll(".auth-link")
  const userLinks = document.querySelectorAll(".user-link")

  if (currentUser) {
    authLinks.forEach((link) => (link.style.display = "none"))
    userLinks.forEach((link) => (link.style.display = "block"))

    // Обновляем имя пользователя если есть элемент
    const userNameElement = document.querySelector(".user-name")
    if (userNameElement) {
      userNameElement.textContent = currentUser.fullName
    }
  } else {
    authLinks.forEach((link) => (link.style.display = "block"))
    userLinks.forEach((link) => (link.style.display = "none"))
  }
}

// Регистрация пользователя
function registerUser(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const userData = {
    id: Date.now(),
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    password: formData.get("password"),
    registrationDate: new Date().toISOString(),
  }

  // Проверяем существование пользователя
  const users = JSON.parse(localStorage.getItem("users"))
  const existingUser = users.find((user) => user.email === userData.email)

  if (existingUser) {
    showNotification("Пользователь с таким email уже существует!", "error")
    return
  }

  const submitButton = event.target.querySelector(".btn")
  showLoadingEffect(submitButton)

  // Сохраняем пользователя
  users.push(userData)
  localStorage.setItem("users", JSON.stringify(users))

  showNotification("Регистрация успешна! Теперь вы можете войти в систему.", "success")

  // Перенаправляем на страницу входа
  setTimeout(() => {
    window.location.href = "login.html"
  }, 2000)
}

// Вход пользователя
function loginUser(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const email = formData.get("email")
  const password = formData.get("password")

  const submitButton = event.target.querySelector(".btn")
  showLoadingEffect(submitButton)

  const users = JSON.parse(localStorage.getItem("users"))
  const user = users.find((u) => u.email === email && u.password === password)

  if (user) {
    currentUser = user
    localStorage.setItem("currentUser", JSON.stringify(user))
    showNotification("Вход выполнен успешно!", "success")

    setTimeout(() => {
      window.location.href = "profile.html"
    }, 1500)
  } else {
    showNotification("Неверный email или пароль!", "error")
  }
}

// Выход пользователя
function logoutUser() {
  currentUser = null
  localStorage.removeItem("currentUser")
  showNotification("Вы вышли из системы", "success")

  setTimeout(() => {
    window.location.href = "index.html"
  }, 1500)
}

// Подача заявки
function submitApplication(event) {
  event.preventDefault()

  if (!currentUser) {
    showNotification("Для подачи заявки необходимо войти в систему!", "error")
    setTimeout(() => {
      window.location.href = "login.html"
    }, 2000)
    return
  }

  const formData = new FormData(event.target)
  const applicationData = {
    id: Date.now(),
    userId: currentUser.id,
    userName: currentUser.fullName,
    specialty: formData.get("specialty"),
    educationType: formData.get("educationType"),
    previousEducation: formData.get("previousEducation"),
    gpa: formData.get("gpa"),
    motivation: formData.get("motivation"),
    status: "pending",
    submissionDate: new Date().toISOString(),
  }

  const submitButton = event.target.querySelector(".btn")
  showLoadingEffect(submitButton)

  const applications = JSON.parse(localStorage.getItem("applications"))
  applications.push(applicationData)
  localStorage.setItem("applications", JSON.stringify(applications))

  showNotification("Заявка успешно подана! Мы рассмотрим её в ближайшее время.", "success")

  // Очищаем форму
  event.target.reset()

  setTimeout(() => {
    window.location.href = "profile.html"
  }, 2000)
}

// Загрузка профиля пользователя
function loadUserProfile() {
  if (!currentUser) {
    window.location.href = "login.html"
    return
  }

  // Заполняем информацию о пользователе
  const profileInfo = document.querySelector(".profile-info")
  if (profileInfo) {
    profileInfo.innerHTML = `
            <h2>Добро пожаловать, ${currentUser.fullName}!</h2>
            <p><strong>Email:</strong> ${currentUser.email}</p>
            <p><strong>Телефон:</strong> ${currentUser.phone}</p>
            <p><strong>Дата регистрации:</strong> ${new Date(currentUser.registrationDate).toLocaleDateString("ru-RU")}</p>
        `
  }

  // Загружаем заявки пользователя
  loadUserApplications()
}

// Загрузка заявок пользователя
function loadUserApplications() {
  const applications = JSON.parse(localStorage.getItem("applications"))
  const userApplications = applications.filter((app) => app.userId === currentUser.id)

  const applicationsList = document.querySelector(".applications-list")
  if (applicationsList) {
    if (userApplications.length === 0) {
      applicationsList.innerHTML = `
                <h3>Ваши заявки</h3>
                <p>У вас пока нет поданных заявок.</p>
                <a href="application.html" class="cta-button">Подать заявку</a>
            `
    } else {
      let applicationsHTML = "<h3>Ваши заявки</h3>"
      userApplications.forEach((app) => {
        const statusText = {
          pending: "На рассмотрении",
          approved: "Одобрена",
          rejected: "Отклонена",
        }

        applicationsHTML += `
                    <div class="application-item">
                        <h4>${app.specialty}</h4>
                        <p><strong>Тип обучения:</strong> ${app.educationType}</p>
                        <p><strong>Дата подачи:</strong> ${new Date(app.submissionDate).toLocaleDateString("ru-RU")}</p>
                        <span class="status ${app.status}">${statusText[app.status]}</span>
                    </div>
                `
      })
      applicationsList.innerHTML = applicationsHTML
    }
  }
}

// Обработчики событий для форм
document.addEventListener("submit", (event) => {
  const form = event.target

  if (!validateForm(form)) {
    event.preventDefault()
    showNotification("Пожалуйста, заполните все обязательные поля корректно!", "error")
    return
  }

  if (form.id === "registerForm") {
    registerUser(event)
  } else if (form.id === "loginForm") {
    loginUser(event)
  } else if (form.id === "applicationForm") {
    submitApplication(event)
  }
})

// Функция для загрузки данных специальностей
function loadSpecialties() {
  const specialties = [
    {
      name: "Информационные системы",
      description: "Разработка и администрирование корпоративных информационных систем",
      duration: "4 года",
      subjects: ["Программирование", "Базы данных", "Системный анализ", "Веб-технологии"],
    },
    {
      name: "Кибербезопасность",
      description: "Защита информации и обеспечение безопасности IT-инфраструктуры",
      duration: "4 года",
      subjects: ["Криптография", "Сетевая безопасность", "Этичный хакинг", "Форензика"],
    },
    {
      name: "Искусственный интеллект",
      description: "Машинное обучение, нейронные сети и интеллектуальные системы",
      duration: "4 года",
      subjects: ["Python", "Машинное обучение", "Нейронные сети", "Компьютерное зрение"],
    },
    {
      name: "Разработка игр",
      description: "Создание компьютерных игр и интерактивных приложений",
      duration: "4 года",
      subjects: ["Unity", "C#", "Геймдизайн", "3D моделирование"],
    },
    {
      name: "Мобильная разработка",
      description: "Создание приложений для iOS и Android платформ",
      duration: "3 года",
      subjects: ["Swift", "Kotlin", "React Native", "Flutter"],
    },
  ]

  return specialties
}

// Функция для отображения специальностей
function displaySpecialties() {
  const specialties = loadSpecialties()
  const container = document.querySelector(".specialties-container")

  if (container) {
    let html = ""
    specialties.forEach((specialty) => {
      html += `
                <div class="card">
                    <h3>${specialty.name}</h3>
                    <p>${specialty.description}</p>
                    <p><strong>Длительность:</strong> ${specialty.duration}</p>
                    <div class="subjects">
                        <strong>Основные предметы:</strong>
                        <ul>
                            ${specialty.subjects.map((subject) => `<li>${subject}</li>`).join("")}
                        </ul>
                    </div>
                </div>
            `
    })
    container.innerHTML = html
  }
}

// Инициализация специальностей при загрузке страницы
if (window.location.pathname.includes("specialties.html")) {
  document.addEventListener("DOMContentLoaded", displaySpecialties)
}

// Инициализация профиля при загрузке страницы
if (window.location.pathname.includes("profile.html")) {
  document.addEventListener("DOMContentLoaded", loadUserProfile)
}

function initMatrixBackground() {
  // Create canvas for matrix effect
  matrixCanvas = document.createElement("canvas")
  matrixCanvas.className = "matrix-rain"
  document.body.appendChild(matrixCanvas)

  matrixCtx = matrixCanvas.getContext("2d")

  // Set canvas size
  function resizeCanvas() {
    matrixCanvas.width = window.innerWidth
    matrixCanvas.height = window.innerHeight

    // Initialize columns
    const columnWidth = 20
    const numColumns = Math.floor(matrixCanvas.width / columnWidth)
    matrixColumns = []

    for (let i = 0; i < numColumns; i++) {
      matrixColumns[i] = {
        x: i * columnWidth,
        y: Math.random() * matrixCanvas.height,
        speed: Math.random() * 3 + 1,
        chars: [],
      }
    }
  }

  resizeCanvas()
  window.addEventListener("resize", resizeCanvas)

  // Start matrix animation
  animateMatrix()
}

function animateMatrix() {
  matrixCtx.fillStyle = "rgba(0, 0, 0, 0.05)"
  matrixCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height)

  matrixCtx.fillStyle = "#00ff41"
  matrixCtx.font = '15px "Fira Code", monospace'

  for (let i = 0; i < matrixColumns.length; i++) {
    const column = matrixColumns[i]

    // Add new character at top
    if (Math.random() < 0.1) {
      column.chars.unshift({
        char: matrixSymbols[Math.floor(Math.random() * matrixSymbols.length)],
        y: 0,
        opacity: 1,
      })
    }

    // Update and draw characters
    for (let j = column.chars.length - 1; j >= 0; j--) {
      const char = column.chars[j]
      char.y += column.speed
      char.opacity -= 0.02

      if (char.opacity <= 0 || char.y > matrixCanvas.height) {
        column.chars.splice(j, 1)
        continue
      }

      matrixCtx.globalAlpha = char.opacity
      matrixCtx.fillText(char.char, column.x, char.y)
    }
  }

  matrixCtx.globalAlpha = 1
  requestAnimationFrame(animateMatrix)
}

function initTypingEffects() {
  const typewriterElements = document.querySelectorAll(".typewriter")

  typewriterElements.forEach((element) => {
    const text = element.textContent
    element.textContent = ""
    element.style.borderRight = "2px solid #00ff41"

    let i = 0
    const typeInterval = setInterval(() => {
      element.textContent += text.charAt(i)
      i++

      if (i >= text.length) {
        clearInterval(typeInterval)
        // Keep cursor blinking
        setTimeout(() => {
          element.style.borderRight = "none"
        }, 2000)
      }
    }, 100)
  })
}

function initTerminalEffects() {
  // Add terminal cursor to specific elements
  const terminalElements = document.querySelectorAll(".terminal-cursor")
  terminalElements.forEach((element) => {
    element.classList.add("terminal-cursor")
  })

  // Add glitch effect to buttons on hover
  const buttons = document.querySelectorAll(".btn, .cta-button")
  buttons.forEach((button) => {
    button.addEventListener("mouseenter", () => {
      addGlitchEffect(button)
    })
  })

  // Add scan line effect to cards
  const cards = document.querySelectorAll(".card")
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      addScanLineEffect(card)
    })
  })
}

function addGlitchEffect(element) {
  const originalText = element.textContent
  const glitchChars = "!@#$%^&*()_+-=[]{}|;:,.<>?"

  let glitchCount = 0
  const glitchInterval = setInterval(() => {
    if (glitchCount > 5) {
      element.textContent = originalText
      clearInterval(glitchInterval)
      return
    }

    let glitchedText = ""
    for (let i = 0; i < originalText.length; i++) {
      if (Math.random() < 0.1) {
        glitchedText += glitchChars[Math.floor(Math.random() * glitchChars.length)]
      } else {
        glitchedText += originalText[i]
      }
    }

    element.textContent = glitchedText
    glitchCount++
  }, 50)
}

function addScanLineEffect(element) {
  const scanLine = document.createElement("div")
  scanLine.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, #00ff41, transparent);
    animation: scan 1s linear;
    pointer-events: none;
    z-index: 10;
  `

  element.style.position = "relative"
  element.appendChild(scanLine)

  setTimeout(() => {
    scanLine.remove()
  }, 1000)
}

function showNotification(message, type = "success") {
  // Удаляем существующие уведомления
  const existingNotifications = document.querySelectorAll(".notification")
  existingNotifications.forEach((notification) => notification.remove())

  const notification = document.createElement("div")
  notification.className = `notification ${type}`

  const prefix = type === "success" ? "[SUCCESS]" : type === "error" ? "[ERROR]" : "[INFO]"
  notification.innerHTML = `<span style="color: #00ff41; font-family: 'Fira Code', monospace;">${prefix}</span> ${message}`

  document.body.appendChild(notification)

  // Показываем уведомление
  setTimeout(() => {
    notification.classList.add("show")
  }, 100)

  // Скрываем уведомление через 4 секунды
  setTimeout(() => {
    notification.classList.remove("show")
    setTimeout(() => {
      notification.remove()
    }, 300)
  }, 4000)
}

function validateForm(form) {
  const inputs = form.querySelectorAll("input[required], select[required], textarea[required]")
  let isValid = true

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      input.style.borderColor = "var(--error)"
      input.style.boxShadow = "0 0 10px rgba(255, 68, 68, 0.5)"
      isValid = false
    } else {
      input.style.borderColor = "var(--primary-green)"
      input.style.boxShadow = "0 0 5px rgba(0, 255, 65, 0.3)"
    }

    // Валидация email
    if (input.type === "email" && input.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(input.value)) {
        input.style.borderColor = "var(--error)"
        input.style.boxShadow = "0 0 10px rgba(255, 68, 68, 0.5)"
        isValid = false
      }
    }

    // Валидация телефона
    if (input.type === "tel" && input.value) {
      const phoneRegex = /^[+]?[0-9\s\-()]{10,}$/
      if (!phoneRegex.test(input.value)) {
        input.style.borderColor = "var(--error)"
        input.style.boxShadow = "0 0 10px rgba(255, 68, 68, 0.5)"
        isValid = false
      }
    }
  })

  return isValid
}

function showLoadingEffect(element, duration = 2000) {
  const originalText = element.textContent
  element.innerHTML = `${originalText}<span class="loading"></span>`

  setTimeout(() => {
    element.textContent = originalText
  }, duration)
}
