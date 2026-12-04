import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { AppBar, Button, Container, IconButton, Toolbar, useMediaQuery } from '@mui/material'
import LogoutIcon from '@mui/icons-material/LogoutOutlined'
import MenuIcon from '@mui/icons-material/MenuOutlined'

import { testsActions } from '../../store/tests/testsSlice'
import { sessionActions } from '../../store/session/sessionSlice'
import { authService } from '../../service/authService'

import logo from '../../assets/logo512.png'

export default function Header() {
  const dispatch = useDispatch()
  const { pathname } = useLocation()
  const isDesktop = useMediaQuery(theme => theme.breakpoints.up('md'), { noSsr: true })

  return (
    <AppBar position="sticky" color="inherit" elevation={1}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          {!isDesktop && pathname !== '/start' ? (
            <IconButton
              edge="start"
              onClick={() => dispatch(testsActions.menuToggled())}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <img
              alt="logo"
              src={logo}
              height="40px"
            />
          )}
          <Button
            sx={{ ml: 'auto' }}
            startIcon={<LogoutIcon />}
            onClick={() => {
              dispatch(sessionActions.sessionEnded())
              authService.logout()
            }}
          >
            Вийти
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
