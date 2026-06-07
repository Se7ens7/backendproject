
import type {NextRequest} from 'next/server'
import {NextResponse} from 'next/server'
import {getLogger} from '@/lib/logger'
import type {SessionWithProfile} from '@/models/users'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'
import {Role} from '@/generated/prisma/enums'

const uuidV4Regex = new RegExp(/[0-9A-F]{8}-[0-9A-F]{4}-4[0-9A-F]{3}-[89AB][0-9A-F]{3}-[0-9A-F]{12}/gi)

const publicRoutes = new Set<string>(['/', '/login', '/register'])

const protectedRoutes = new Set<string>([
  '/nation/:param',
  '/nation/:param/regiment/create',
  '/nation/:param/regiment/:param',
  '/campaigns/:param',
  '/manage',
  '/manage/battle',
  '/manage/battle/create',
  '/manage/battle/edit/:param',
  '/manage/campaigns',
  '/manage/campaigns/create',
  '/manage/campaigns/edit/:param',
  '/manage/equipment',
  '/manage/equipment/create',
  '/manage/equipment/edit/:param',
  '/manage/nation',
  '/manage/nation/create',
  '/manage/nation/edit/:param',
  '/manage/nationType',
  '/manage/nationType/create',
  '/manage/nationType/edit/:param',
  '/manage/regiment',
  '/manage/regiment/create',
  '/manage/regiment/edit/:param',
  '/manage/user',
  '/manage/user/create',
  '/manage/user/edit/:param',
])

const publicRedirects: Record<string, string> = {
  '/login': '/',
  '/register': '/',
}

export async function redirectProxy(
  request: NextRequest,
  response: NextResponse,
  session: SessionWithProfile | null,
): Promise<NextResponse> {
  const parameterizedRoute = request.nextUrl.pathname.replaceAll(uuidV4Regex, ':param')
  const logger = await getLogger()


  if (
    parameterizedRoute.startsWith('/manage')
    || parameterizedRoute.includes('/edit')
    || parameterizedRoute.includes('/create'))
  {
    const profile = await getSessionProfileFromCookie()

    if (!profile) {
      logger.warn(`Unauthenticated access to ${request.nextUrl.pathname}`)
      return NextResponse.redirect(new URL('/login', request.url))
    }

    if (profile.role === 'User') {
      logger.warn(`Unauthorized user ${profile.id} tried accessing ${request.nextUrl.pathname}`)
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  if (parameterizedRoute.includes('/manage/user'))
  {
    const profile = await getSessionProfileFromCookie()

    if (!profile) {
      logger.warn(`Unauthenticated access to ${request.nextUrl.pathname}`)
      return NextResponse.redirect(new URL('/login', request.url))
    }

    if (profile.role === 'Editor') {
      logger.warn(`Unauthorized user ${profile.id} tried accessing ${request.nextUrl.pathname}`)
      return NextResponse.redirect(new URL('/manage', request.url))
    }
  }

  if (publicRedirects[parameterizedRoute] && session) {
    return NextResponse.redirect(new URL(publicRedirects[parameterizedRoute], request.url))
  }

  if (publicRoutes.has(parameterizedRoute)) {
    return response
  }

  if (protectedRoutes.has(parameterizedRoute) && session) {
    return response
  }

  if (protectedRoutes.has(parameterizedRoute) && !session) {
    logger.warn(`Someone tried to access ${request.nextUrl.pathname} while unauthenticated.`)
    return NextResponse.redirect(new URL('/login', request.url))
  }



  // API Routes must perform their own authentication since these can be called from external applications.
  if (parameterizedRoute.startsWith('/api')) {
    return response
  }

  logger.warn(`Granting access to ${request.nextUrl.pathname} because its access level hasn't been configured.`)

  return response
}
