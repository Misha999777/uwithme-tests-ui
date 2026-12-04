import { Fragment, useEffect, useState } from 'react'

import { useDispatch, useSelector } from 'react-redux'
import { skipToken } from '@reduxjs/toolkit/query'
import { useNavigate } from 'react-router-dom'
import { Button, Card, CardContent, CardHeader, Stack, TextField } from '@mui/material'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'

import { selectTestId, testsActions } from '../../store/tests/testsSlice'
import { useDeleteTestMutation, useFetchTestQuery, useSaveTestMutation } from '../../store/tests/testsApiSlice'
import { hasAdminRole } from '../../service/authService'
import QuestionList from './QuestionList'
import TestSessionList from './ResultList'

const NAME_MAX_LENGTH = 255
const QUESTIONS_NUMBER_MAX = 1000
const DURATION_MINUTES_MAX = 1000

function integerError(value, max) {
  const text = String(value).trim()
  if (!text) {
    return 'Обовʼязкове поле'
  }
  if (!/^\d+$/.test(text)) {
    return 'Введіть ціле число'
  }
  if (Number(text) < 1 || Number(text) > max) {
    return `Значення має бути від 1 до ${max}`
  }
  return null
}

function validate({ name, questionsNumber, durationMinutes }) {
  return {
    name: !name.trim()
      ? 'Обовʼязкове поле'
      : name.trim().length > NAME_MAX_LENGTH ? `Не більше ${NAME_MAX_LENGTH} символів` : null,
    questionsNumber: integerError(questionsNumber, QUESTIONS_NUMBER_MAX),
    durationMinutes: integerError(durationMinutes, DURATION_MINUTES_MAX),
  }
}

export default function Test() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const selectedTestId = useSelector(selectTestId)

  const { currentData } = useFetchTestQuery(selectedTestId ?? skipToken)
  const [saveTest] = useSaveTestMutation()
  const [deleteTest] = useDeleteTestMutation()

  const [name, setName] = useState('')
  const [questionsNumber, setQuestionsNumber] = useState('')
  const [durationMinutes, setDurationMinutes] = useState('')
  const [showErrors, setShowErrors] = useState(false)

  const errors = validate({ name, questionsNumber, durationMinutes })
  const isValid = Object.values(errors).every(error => !error)

  useEffect(() => {
    if (!hasAdminRole()) {
      navigate('/start')
    }
    setName(currentData?.name ?? '')
    setQuestionsNumber(currentData?.questionsNumber ?? '')
    setDurationMinutes(currentData?.durationMinutes ?? '')
    setShowErrors(false)
  }, [currentData, navigate])

  return (
    <Stack spacing={3}>
      <Card>
        <CardHeader title="Налаштування тесту" />
        <CardContent>
          <Stack component="form" spacing={2} autoComplete="off" noValidate>
            <TextField
              required
              label="Назва"
              value={name}
              error={showErrors && !!errors.name}
              helperText={showErrors && errors.name}
              onChange={e => setName(e.target.value)}
            />
            <TextField
              required
              label="Кількість питань"
              value={questionsNumber}
              error={showErrors && !!errors.questionsNumber}
              helperText={showErrors && errors.questionsNumber}
              slotProps={{ htmlInput: { inputMode: 'numeric' } }}
              onChange={e => setQuestionsNumber(e.target.value)}
            />
            <TextField
              required
              label="Тривалість тесту, хв"
              value={durationMinutes}
              error={showErrors && !!errors.durationMinutes}
              helperText={showErrors && errors.durationMinutes}
              slotProps={{ htmlInput: { inputMode: 'numeric' } }}
              onChange={e => setDurationMinutes(e.target.value)}
            />
            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                onClick={() => {
                  setShowErrors(true)
                  if (!isValid) {
                    return
                  }
                  saveTest({
                    ...currentData,
                    name: name.trim(),
                    durationMinutes: Number(durationMinutes),
                    questionsNumber: Number(questionsNumber),
                  })
                }}
              >
                {selectedTestId ? 'Зберегти' : 'Створити'}
              </Button>
              {selectedTestId && (
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteOutlineIcon />}
                  onClick={() => {
                    dispatch(testsActions.testSelected(null))
                    deleteTest(selectedTestId)
                  }}
                >
                  Видалити тест
                </Button>
              )}
            </Stack>
          </Stack>
        </CardContent>
      </Card>
      {selectedTestId && (
        <Fragment>
          <QuestionList />
          <TestSessionList />
        </Fragment>
      )}
    </Stack>
  )
}
