import { useState } from 'react'

import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Alert, Button, Card, List, ListItemButton, ListItemText, Snackbar, Stack } from '@mui/material'
import AddIcon from '@mui/icons-material/AddOutlined'
import LinkIcon from '@mui/icons-material/LinkOutlined'

import { useFetchTestsQuery } from '../../store/tests/testsApiSlice'
import { selectTestId, testsActions } from '../../store/tests/testsSlice'

export default function TestSelector() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const selectedTestId = useSelector(selectTestId)

  const { data } = useFetchTestsQuery()

  const [show, setShow] = useState(false)

  function copyTestUrl() {
    const textarea = document.createElement('textarea')
    textarea.textContent = window.location.origin + '/start?testId=' + selectedTestId

    document.body.appendChild(textarea)
    textarea.select()

    try {
      document.execCommand('copy')
      setShow(true)
    } finally {
      document.body.removeChild(textarea)
    }
  }

  const listItems = data?.map(item => (
    <ListItemButton
      key={item.name}
      selected={item.id === selectedTestId}
      onClick={() => {
        dispatch(testsActions.testSelected(item.id))
        navigate('/admin')
      }}
    >
      <ListItemText primary={item.name} />
    </ListItemButton>
  ))

  return (
    <Stack spacing={2}>
      <Button
        fullWidth
        variant="contained"
        startIcon={<LinkIcon />}
        disabled={!selectedTestId}
        onClick={() => copyTestUrl()}
      >
        Створити посилання
      </Button>
      <Button
        fullWidth
        variant="outlined"
        startIcon={<AddIcon />}
        onClick={() => {
          dispatch(testsActions.testSelected(null))
          navigate('/admin')
        }}
      >
        Додати тест
      </Button>
      <Card>
        <List disablePadding>
          {listItems}
        </List>
      </Card>
      <Snackbar
        open={show}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        onClose={() => setShow(false)}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setShow(false)}
        >
          Посилання скопійовано
        </Alert>
      </Snackbar>
    </Stack>
  )
}
