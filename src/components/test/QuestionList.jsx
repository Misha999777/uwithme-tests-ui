import { useDispatch, useSelector } from 'react-redux'
import { skipToken } from '@reduxjs/toolkit/query'
import { useNavigate } from 'react-router-dom'
import { Button, Card, CardHeader, IconButton, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'
import AddIcon from '@mui/icons-material/AddOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'

import { selectTestId, testsActions } from '../../store/tests/testsSlice'
import { useDeleteQuestionMutation, useFetchQuestionsQuery } from '../../store/tests/testsApiSlice'

export default function QuestionList() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const selectedTestId = useSelector(selectTestId)

  const { currentData } = useFetchQuestionsQuery(selectedTestId ?? skipToken)
  const [deleteQuestion] = useDeleteQuestionMutation()

  const questions = currentData?.map(item => (
    <TableRow
      hover
      key={item.id}
      onClick={() => {
        dispatch(testsActions.questionSelected(item.id))
        navigate('/question')
      }}
    >
      <TableCell>
        {item.text}
      </TableCell>
      <TableCell align="right">
        <IconButton
          color="error"
          onClick={(event) => {
            event.stopPropagation()
            deleteQuestion({ testId: selectedTestId, questionId: item.id })
          }}
        >
          <DeleteOutlineIcon />
        </IconButton>
      </TableCell>
    </TableRow>
  ))

  return (
    <Card>
      <CardHeader
        title="Питання"
        action={(
          <Button
            startIcon={<AddIcon />}
            onClick={() => {
              dispatch(testsActions.questionSelected(null))
              navigate('/question')
            }}
          >
            Додати питання
          </Button>
        )}
      />
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Текст питання</TableCell>
            <TableCell align="right">Дії</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>{questions}</TableBody>
      </Table>
    </Card>
  )
}
