import { Button, Chip, Stack } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForwardOutlined'

export default function Paging({ result, questions, selectedQuestion, userAnswersByQuestionId, onQuestionSelected }) {

  const nextQuestion = (() => {
    const index = questions?.map(question => question.id)
      .indexOf(selectedQuestion?.id) ?? -1
    if (index < 0) {
      return null
    }

    return questions[index + 1]
  })()

  function getColor(question) {
    const userAnswers = userAnswersByQuestionId?.[question.id]

    if (!result) {
      return userAnswers?.length ? 'success' : 'error'
    }

    const correctAnswers = question.answers
      .filter(answer => answer.correct)
      .map(answer => answer.text)
    const isCorrect = correctAnswers.length === userAnswers?.length
      && correctAnswers.every(answer => userAnswers?.includes(answer))

    return isCorrect ? 'success' : 'error'
  }

  const listItems = questions?.map((item, id) => (
    <Chip
      key={item.id}
      label={id + 1}
      color={getColor(item)}
      variant={selectedQuestion?.id === item.id ? 'filled' : 'outlined'}
      onClick={() => onQuestionSelected(item)}
    />
  ))

  return (
    <Stack spacing={3} sx={{ alignItems: 'center' }}>
      {nextQuestion && (
        <Button
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          onClick={() => onQuestionSelected(nextQuestion)}
        >
          Наступне питання
        </Button>
      )}
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', justifyContent: 'center' }}>
        {listItems}
      </Stack>
    </Stack>
  )
}
