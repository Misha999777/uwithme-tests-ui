import { useEffect, useRef, useState } from 'react'

import { useSelector } from 'react-redux'
import { skipToken } from '@reduxjs/toolkit/query'
import { Alert, Button, Card, CardContent, Snackbar, Stack, Typography } from '@mui/material'
import DoneAllIcon from '@mui/icons-material/DoneAllOutlined'
import TimerOutlinedIcon from '@mui/icons-material/TimerOutlined'

import { useFetchTestSessionQuery, useSaveTestSessionMutation } from '../../store/session/sessionApiSlice'
import { selectAnswers, selectTestId } from '../../store/session/sessionSlice'

function formatTime(milliseconds) {
  const totalSeconds = Math.ceil(milliseconds / 1000)
  return [Math.floor(totalSeconds / 3600), Math.floor(totalSeconds / 60) % 60, totalSeconds % 60]
    .map(value => String(value).padStart(2, '0'))
    .join(':')
}

export default function Timer() {
  const testId = useSelector(selectTestId)
  const userAnswers = useSelector(selectAnswers)

  const { currentData } = useFetchTestSessionQuery(testId ?? skipToken)
  const [saveTestSession, { error }] = useSaveTestSessionMutation()

  const [show, setShow] = useState(false)

  useEffect(() => {
    if (error) {
      setShow(true)
    }
  }, [error])

  const [now, setNow] = useState(Date.now())
  const autoSavedRef = useRef(false)

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(interval)
  }, [])

  const dueTime = currentData
    ? new Date(currentData.startTime).getTime() + currentData.durationMinutes * 60_000
    : null
  const remaining = dueTime === null ? 0 : Math.max(0, dueTime - now)
  const isExpired = dueTime !== null && remaining === 0

  useEffect(() => {
    if (isExpired && !autoSavedRef.current) {
      autoSavedRef.current = true
      saveTestSession({ ...currentData, userAnswersByQuestionId: userAnswers })
    }
  }, [isExpired, currentData, userAnswers, saveTestSession])

  return (
    <Card>
      <CardContent>
        <Stack spacing={2} sx={{ alignItems: 'center' }}>
          <TimerOutlinedIcon color="primary" fontSize="large" />
          <Typography variant="h4">
            {formatTime(remaining)}
          </Typography>
          <Button
            fullWidth
            variant="contained"
            startIcon={<DoneAllIcon />}
            onClick={() => saveTestSession({ ...currentData, userAnswersByQuestionId: userAnswers })}
          >
            Закінчити тест
          </Button>
        </Stack>
      </CardContent>
      <Snackbar
        open={show}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          severity="error"
          variant="filled"
          onClose={() => setShow(false)}
        >
          Не вдається зберігти результати тесту.
          <br />
          Перевірте ваше інтернет-з'єднання і перезавантажте сторінку.
        </Alert>
      </Snackbar>
    </Card>
  )
}
