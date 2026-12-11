import { createElement as h } from 'react'
import { MemoryRouter } from 'react-router-dom'
import TestRunner from '@app/components/TestRunner'
import { setupStudent } from './_student'

// Màn luyện tập: mỗi màn một câu, chạm để trả lời, chấm ngay, có giải thích tiếng Việt
const questions = [
  { id: 'q1', type: 'multiple_choice', question: 'Chọn nghĩa đúng của từ "channel".', options: ['kênh truyền hình', 'chương trình', 'phim hoạt hình', 'người dẫn chương trình'], correct_answer: 'kênh truyền hình', explanation: '"channel" là kênh truyền hình, ví dụ: VTV3 is my favourite channel.' },
  { id: 'q2', type: 'multiple_choice', question: 'Chọn từ đúng: My brother likes ___ cartoons.', options: ['watch', 'watching', 'watches'], correct_answer: 'watching', explanation: 'Sau "like" dùng V-ing: likes watching.' },
  { id: 'q3', type: 'word_order', question: 'Sắp xếp thành câu đúng.', tokens: ['What', 'is', 'your', 'favourite', 'programme'], correct_answer: 'What is your favourite programme' },
]
export async function setup() {
  await setupStudent()
}
export async function ready() {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
  document.querySelector('[data-test-start]')?.click()
  await sleep(400)
  const opt = [...document.querySelectorAll('[data-practice-question] button')].find((b) => b.textContent.trim().endsWith('kênh truyền hình'))
  opt?.click()
  await sleep(200)
  document.querySelector('[data-practice-action="check"]')?.click()
  await sleep(600)
}
const lesson = {
  id: 'm-demo', source: 'system', title: 'Unit 7 · Television · Từ vựng', duration_minutes: 10,
  content: { test: { sections: [{ title: 'Từ vựng', points: 9, questions }] } },
}
export default function Screen() {
  return h(MemoryRouter, null, h(TestRunner, { lesson, userId: 'k1', onClose() {} }))
}
