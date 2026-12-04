import { useNavigate } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'
import { skipToken } from '@reduxjs/toolkit/query'
import { Card, CardHeader, IconButton, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'

import { selectTestId, testsActions } from '../../store/tests/testsSlice'
import { useDeleteResultMutation, useFetchResultsQuery } from '../../store/tests/testsApiSlice'

export default function ResultList() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const selectedTestId = useSelector(selectTestId)

  const { currentData } = useFetchResultsQuery(selectedTestId ?? skipToken)
  const [deleteResult] = useDeleteResultMutation()

  const testSessions = currentData?.map(item => (
    <TableRow
      hover
      key={item.id}
      onClick={() => {
        dispatch(testsActions.resultSelected(item))
        navigate('/result')
      }}
    >
      <TableCell>
        {item.userName}
      </TableCell>
      <TableCell>
        {Math.round(item.score)}
      </TableCell>
      <TableCell sx={{ color: item.elapsedTime > item.durationMinutes ? 'error.main' : undefined }}>
        {item.elapsedTime}
      </TableCell>
      <TableCell align="right">
        <IconButton
          color="error"
          onClick={(event) => {
            event.stopPropagation()
            deleteResult({ testId: selectedTestId, sessionId: item.id })
          }}
        >
          <DeleteOutlineIcon />
        </IconButton>
      </TableCell>
    </TableRow>
  ))

  return (
    <Card>
      <CardHeader title="Результати" />
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Імʼя</TableCell>
            <TableCell>Бал</TableCell>
            <TableCell>Час</TableCell>
            <TableCell align="right">Дії</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>{testSessions}</TableBody>
      </Table>
    </Card>
  )
}
