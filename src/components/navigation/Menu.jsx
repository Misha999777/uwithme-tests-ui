import { useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { skipToken } from '@reduxjs/toolkit/query'
import { Box, Divider, Drawer, IconButton, Toolbar, useMediaQuery } from '@mui/material'
import CloseIcon from '@mui/icons-material/CloseOutlined'

import { selectIsMenuOpened, testsActions } from '../../store/tests/testsSlice'
import { useFetchTestsQuery } from '../../store/tests/testsApiSlice'
import TestSelector from './TestSelector'
import Timer from '../session/Timer'

import logo from '../../assets/logo512.png'

export default function Menu() {
  const dispatch = useDispatch()
  const { pathname } = useLocation()
  const isDesktop = useMediaQuery(theme => theme.breakpoints.up('md'), { noSsr: true })

  const isMenuOpened = useSelector(selectIsMenuOpened)

  useFetchTestsQuery(pathname === '/test' ? skipToken : undefined)

  const elements = pathname === '/test' ? <Timer /> : <TestSelector />

  if (isDesktop) {
    return (
      <Box component="nav" sx={{ width: 280, flexShrink: 0 }}>
        {elements}
      </Box>
    )
  }

  return (
    <Drawer
      open={isMenuOpened}
      onClose={() => dispatch(testsActions.menuToggled())}
    >
      <Box sx={{ width: 280 }}>
        <Toolbar>
          <img
            alt="logo"
            src={logo}
            height="40px"
          />
          <IconButton
            edge="end"
            sx={{ ml: 'auto' }}
            onClick={() => dispatch(testsActions.menuToggled())}
          >
            <CloseIcon />
          </IconButton>
        </Toolbar>
        <Divider />
        <Box sx={{ p: 2 }}>
          {elements}
        </Box>
      </Box>
    </Drawer>
  )
}
