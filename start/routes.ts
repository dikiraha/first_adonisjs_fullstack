/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

router.on('/').render('pages/home')

router.get('/user/:name', ({ params }) => {
  return `Hello ${params.name}`
})

router.get('/posts/::id', ({ params }) => {
  return params.id
})
