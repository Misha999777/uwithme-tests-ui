import { Fragment } from 'react'

import { Backdrop, CircularProgress } from '@mui/material'

export default function LoadingIndicator({ loading = true, children = null }) {
  return (
    <Fragment>
      {children}
      <Backdrop
        open={loading}
        sx={{ color: 'common.white', zIndex: theme => theme.zIndex.modal + 1 }}
      >
        <CircularProgress color="inherit" aria-label="Завантаження" />
      </Backdrop>
    </Fragment>
  )
}
