import { useEffect, useRef } from 'react'

import { useDispatch, useSelector } from 'react-redux'
import { skipToken } from '@reduxjs/toolkit/query'
import { useNavigate } from 'react-router-dom'
import { Stack } from '@mui/material'

import { selectAnswers, selectQuestionId, selectTestId, sessionActions } from '../../store/session/sessionSlice'
import { useFetchTestSessionQuery } from '../../store/session/sessionApiSlice'
import Paging from '../navigation/Paging'
import QuestionViewer from '../common/QuestionViewer'

export default function Session() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const testId = useSelector(selectTestId)
  const selectedQuestionId = useSelector(selectQuestionId)
  const userAnswers = useSelector(selectAnswers)

  const { currentData } = useFetchTestSessionQuery(testId ?? skipToken)

  const lastTestIdRef = useRef()
  if (testId) {
    lastTestIdRef.current = testId
  }

  useEffect(() => {
    if (!testId) {
      navigate(lastTestIdRef.current ? '/start?testId=' + lastTestIdRef.current : '/start')
    }
  }, [testId, navigate])

  const selectedQuestion = currentData?.questionSnapshots
    ?.find(question => question.id === selectedQuestionId)

  return (
    <Stack spacing={3}>
      <QuestionViewer
        question={selectedQuestion}
        userAnswers={userAnswers}
        onAnswerSelected={data => dispatch(sessionActions.answerSelected(data))}
      />
      <Paging
        questions={currentData?.questionSnapshots}
        selectedQuestion={selectedQuestion}
        userAnswersByQuestionId={userAnswers}
        onQuestionSelected={question => dispatch(sessionActions.questionSelected(question.id))}
      />
    </Stack>
  )
}
