import { Box, Card, CardContent, Checkbox, FormControlLabel, FormGroup, Radio, Stack, Typography } from '@mui/material'

import MarkdownRenderer from './MarkdownRenderer'

export default function QuestionViewer({ result, question, userAnswers, onAnswerSelected }) {

  const Control = question?.multipleChoice ? Checkbox : Radio

  const answerOptions = question?.answers.map(answer => (
    <FormControlLabel
      key={answer.text}
      disabled={result}
      label={(
        <Typography color={answer.correct ? 'success' : undefined}>
          {answer.text}
        </Typography>
      )}
      control={(
        <Control
          checked={userAnswers?.[question.id]?.includes(answer.text) ?? false}
          onChange={() => onAnswerSelected({
            multipleChoice: question.multipleChoice,
            questionId: question.id,
            answer: answer.text,
          })}
        />
      )}
    />
  ))

  return (
    <Card>
      <CardContent>
        <Stack spacing={3} sx={{ alignItems: 'center' }}>
          <Box sx={{ width: '100%', overflowX: 'auto', textAlign: 'center', '& pre': { display: 'inline-block', textAlign: 'left' } }}>
            <MarkdownRenderer source={question?.text} />
          </Box>
          <FormGroup>
            {answerOptions}
          </FormGroup>
        </Stack>
      </CardContent>
    </Card>
  )
}
