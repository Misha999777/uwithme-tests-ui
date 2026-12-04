import { useEffect } from 'react'

import { useNavigate, useSearchParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { skipToken } from '@reduxjs/toolkit/query'
import { Alert, AlertTitle, Container } from '@mui/material'

import { useFetchTestSessionQuery } from '../../store/session/sessionApiSlice'
import { selectTestId } from '../../store/session/sessionSlice'

export default function Begin() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const selectedTestId = useSelector(selectTestId)

  const urlTestId = searchParams.get('testId')
  const testId = urlTestId ?? selectedTestId

  const { currentData, isError } = useFetchTestSessionQuery(testId ?? skipToken)

  useEffect(() => {
    if (currentData && !currentData.elapsedTime) {
      navigate('/test')
    }
  }, [currentData, navigate])

  if (!testId || isError) {
    return (
      <Container maxWidth="sm">
        <Alert severity="error">
          <AlertTitle>Помилка</AlertTitle>
          Тест не обрано, якщо ви хочете пройти тест - перейдіть за посиланням, котре вам надав викладач
        </Alert>
      </Container>
    )
  }

  if (!currentData?.elapsedTime) {
    return
  }

  if (currentData.elapsedTime > currentData.durationMinutes) {
    return (
      <Container maxWidth="sm">
        <Alert severity="error">
          <AlertTitle>Помилка</AlertTitle>
          Ви не завершили тест вчасно, зв'яжіться з викладачем.
        </Alert>
      </Container>
    )
  } else {
    return (
      <Container maxWidth="sm">
        <Alert severity="success">
          <AlertTitle>Дякуємо</AlertTitle>
          Результати тесту збережено
        </Alert>
      </Container>
    )
  }
}
