import express from 'express'
import cors from 'cors'
import axios from 'axios'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const port = process.env.PORT || 5000
const model = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile'

app.use(cors())
app.use(express.json({ limit: '1mb' }))

app.get('/', (request, response) => {
  response.json({
    status: 'ok',
    service: 'AI Screen Assistant backend',
  })
})

app.post('/ai', async (request, response) => {
  const { content = '', question = '' } = request.body ?? {}

  if (!content.trim()) {
    return response.status(400).json({ error: 'Content is required.' })
  }

  const prompt = question.trim()
    ? `Answer based on content:\n${content}\nQuestion: ${question}`
    : `Summarize:\n${content}`

  try {
    const groqResponse = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model,
        messages: [{ role: 'user', content: prompt }],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    )

    return response.json({
      result: groqResponse.data.choices[0].message.content,
    })
  } catch (error) {
    const upstreamMessage =
      error?.response?.data?.error?.message ||
      error?.response?.data?.error ||
      error?.message ||
      'Unknown AI error'

    return response.status(500).json({
      error: 'AI failed',
      details: upstreamMessage,
    })
  }
})

app.listen(port, () => {
  console.log(`Server running on ${port}`)
})
