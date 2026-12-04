import { useEffect } from 'react'

import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Box, Container, Stack } from '@mui/material'

import { selectAdminLoading } from './store/tests/testsApiSlice'
import { selectSessionLoading } from './store/session/sessionApiSlice'
import { authService, hasAdminRole } from './service/authService'
import LoadingIndicator from './components/common/LoadingIndicator'
import Header from './components/navigation/Header'
import Menu from './components/navigation/Menu'

export default function App() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const adminLoading = useSelector(selectAdminLoading)
  const studentLoading = useSelector(selectSessionLoading)

  const isLoading = adminLoading || studentLoading
  const shouldShowMenu = pathname !== '/' && pathname !== '/start'

  const isLoggedIn = authService.isLoggedIn()
  const isAdmin = hasAdminRole()

  useEffect(() => {
    if (pathname === '/' && isAdmin) {
      navigate('/admin')
    }
    if (pathname === '/' && !isAdmin) {
      navigate('/start')
    }
  }, [pathname, isAdmin, navigate])

  if (!isLoggedIn) {
    return <LoadingIndicator />
  }

  return (
    <LoadingIndicator loading={isLoading}>
      <Header />
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Stack direction="row" spacing={4}>
          {shouldShowMenu && <Menu />}
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Outlet />
          </Box>
        </Stack>
      </Container>
    </LoadingIndicator>
  )
}
