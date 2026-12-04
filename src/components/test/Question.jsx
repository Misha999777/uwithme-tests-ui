import { useEffect, useRef, useState } from 'react'

import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { skipToken } from '@reduxjs/toolkit/query'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Stack,
  TextField,
  Typography
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMoreOutlined'
import SaveIcon from '@mui/icons-material/SaveOutlined'

import { selectQuestionId, selectTestId } from '../../store/tests/testsSlice'
import { useFetchQuestionQuery, useSaveQuestionMutation } from '../../store/tests/testsApiSlice'
import MarkdownEditor from '../common/MarkdownEditor'

export default function Question() {
  const navigate = useNavigate()

  const selectedTestId = useSelector(selectTestId)
  const selectedQuestionId = useSelector(selectQuestionId)

  const { currentData } = useFetchQuestionQuery(
    selectedQuestionId
      ? { testId: selectedTestId, questionId: selectedQuestionId }
      : skipToken,
  )
  const [saveQuestion] = useSaveQuestionMutation()

  const [answers, setAnswers] = useState([])
  const [text, setText] = useState('')
  const [showErrors, setShowErrors] = useState(false)
  const nextIdRef = useRef(0)

  useEffect(() => {
    if (!selectedTestId) {
      navigate('/admin')
    }
    setText(currentData?.text ?? '')
    setAnswers((currentData?.answers ?? []).map(a => ({ ...a, id: nextIdRef.current++ })))
  }, [currentData, selectedTestId, navigate])

  function answerSelected(id, key, value) {
    const copy = [...answers]
    copy[id] = {
      id: copy[id]?.id ?? nextIdRef.current++,
      ...copy[id],
      [key]: value,
    }

    if (key === 'text' && value.length === 0) {
      copy.splice(id, 1)
    }

    setAnswers(copy)
  }

  const isBlank = answer => answer.text != null && !answer.text.trim()

  const answersToRender = [...answers, { id: nextIdRef.current }].map((answer, i) => (
    <Accordion key={answer.id} variant="outlined">
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography
          color={showErrors && isBlank(answer)
            ? 'error'
            : answer.correct ? 'success' : answer.text == null || isBlank(answer) ? 'textSecondary' : undefined}
        >
          {isBlank(answer) ? 'Порожня відповідь' : answer.text ?? 'Додати варіант відповіді'}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <TextField
          fullWidth
          multiline
          label="Текст відповіді"
          value={answer.text ?? ''}
          error={showErrors && isBlank(answer)}
          helperText={showErrors && isBlank(answer) && 'Відповідь не може бути порожньою'}
          onChange={e => answerSelected(i, 'text', e.target.value)}
        />
        <FormControlLabel
          label="Правильна"
          control={(
            <Checkbox
              checked={answer.correct ?? false}
              onChange={() => answerSelected(i, 'correct', !answer.correct)}
            />
          )}
        />
      </AccordionDetails>
    </Accordion>
  ))

  return (
    <Card
      component="form"
      autoComplete="off"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        setShowErrors(true)
        if (!text.trim() || answers.some(isBlank)) {
          return
        }
        saveQuestion({
          testId: selectedTestId,
          question: {
            ...currentData,
            text: text,
            answers: answers.map(({ text, correct }) => ({ text, correct })),
          },
        })
        navigate('/admin')
      }}
    >
      <CardHeader title="Питання" />
      <CardContent>
        <Stack spacing={3}>
          <div>
            <MarkdownEditor
              value={text}
              onChange={text => setText(text)}
            />
            {showErrors && !text.trim() && (
              <FormHelperText error>
                Введіть текст питання
              </FormHelperText>
            )}
          </div>
          <div>
            {answersToRender}
          </div>
          <div>
            <Button
              variant="contained"
              type="submit"
              startIcon={<SaveIcon />}
            >
              Зберегти
            </Button>
          </div>
        </Stack>
      </CardContent>
    </Card>
  )
}
