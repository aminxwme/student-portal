
const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = 3001

const dataPath = path.join(__dirname, 'data.json')

app.use(cors())
app.use(express.json())

function readData() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf8'))
}

function saveData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2))
}

// Проверка работы сервера
app.get('/', (req, res) => {
  res.json({ message: 'StudyTrack API работает!' })
})

// Получение всех учебных работ
app.get('/api/works', (req, res) => {
  const data = readData()
  res.json(data.works)
})

// Добавление учебной работы
app.post('/api/works', (req, res) => {
  const data = readData()
  const { subjectId, title, earnedPoints, status } = req.body

  const subjectNumber = Number(subjectId)
  const earnedNumber = Number(earnedPoints)

  if (
    !title?.trim() ||
    !Number.isInteger(subjectNumber) ||
    !Number.isFinite(earnedNumber) ||
    earnedNumber < 0
  ) {
    return res.status(400).json({
      message: 'Некорректные данные работы',
    })
  }

  const newWork = {
    id: data.works.length
      ? Math.max(...data.works.map((work) => work.id)) + 1
      : 1,
    subjectId: subjectNumber,
    title: title.trim(),
    earnedPoints: earnedNumber,
    status: status || 'planned',
  }

  data.works.push(newWork)
  saveData(data)

  res.status(201).json(newWork)
})

// Изменение учебной работы
app.put('/api/works/:id', (req, res) => {
  const data = readData()
  const id = Number(req.params.id)
  const index = data.works.findIndex((work) => work.id === id)

  if (index === -1) {
    return res.status(404).json({ message: 'Работа не найдена' })
  }

  data.works[index] = {
    ...data.works[index],
    ...req.body,
    id,
  }

  saveData(data)
  res.json(data.works[index])
})

// Удаление учебной работы
app.delete('/api/works/:id', (req, res) => {
  const data = readData()
  const id = Number(req.params.id)
  const index = data.works.findIndex((work) => work.id === id)

  if (index === -1) {
    return res.status(404).json({ message: 'Работа не найдена' })
  }

  const deletedWork = data.works.splice(index, 1)[0]
  saveData(data)

  res.json({
    message: 'Работа удалена',
    work: deletedWork,
  })
})

// Частичное изменение учебной работы
app.patch('/api/works/:id', (req, res) => {
  const data = readData()
  const id = Number(req.params.id)
  const index = data.works.findIndex((work) => work.id === id)

  if (index === -1) {
    return res.status(404).json({
      message: 'Работа не найдена',
    })
  }

  data.works[index] = {
    ...data.works[index],
    ...req.body,
    id,
  }

  saveData(data)
  res.json(data.works[index])
})

// Авторизация пользователя
app.post('/api/login', (req, res) => {
  const { login, password } = req.body

  if (!login || !password) {
    return res.status(400).json({
      message: 'Заполните логин и пароль',
    })
  }

  if (login === 'demo' && password === 'demo123') {
    return res.json({
      user: {
        name: 'Демо Пользователь',
      },
    })
  }

  res.status(401).json({
    message: 'Неверный логин или пароль',
  })
})

app.listen(PORT, () => {
  console.log(`StudyTrack server запущен: http://localhost:${PORT}`)
})
