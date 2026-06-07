/**
 * Het 'use server' directive wordt gebruikt om aan te geven dat de code in dit bestand enkel server actions bevat.
 * Server actions zijn asynchrone functies die enkel op de server uitgevoerd kunnen worden.
 * Een server action wordt automatisch geconverteerd naar HTTP endpoints door Next.js en kunnen dus aangeroepen worden
 * van op de client.
 *
 * Zodra het 'use server' directive toegevoegd wordt, mag het bestand enkel asynchrone functies exporteren.
 */
'use server'

import {redirect} from 'next/navigation'
import {revalidatePath} from 'next/cache'
import {
  AddFavorite,
  createUser,
  DeleteUser,
  getUserByEmail,
  GetUserById,
  GetUserWithFavorites,
  RemoveFavorite,
  startSession,
  stopSession,
  updateUser,
} from '@/dal/users'
import {getSalt, hashOptions, verifyPassword} from '@/lib/passwordUtils'
import {clearSessionCookie, getSessionId, getSessionProfileFromCookie, setSessionCookie} from '@/lib/sessionUtils'
import {protectedFormAction, protectedServerFunction, publicFormAction} from '@/lib/serverFunctions'
import {
  createUserSchema,
  manageFavoriteSchema,
  registerSchema,
  signInSchema,
  updateRoleSchema,
  updateUserSchema,
  userSchema,
} from '@/schemas/userSchemas'
import {Role} from '@/generated/prisma/enums'
import {deleteSchema} from '@/schemas/defaultSchemas'
import {User} from '@/generated/prisma/client'

export const registerAction = publicFormAction({
  schema: registerSchema,
  serverFn: async ({data: {passwordConfirmation: _, ...data}, logger}) => {
    const user = await createUser(data)
    logger.info(`New user created: ${user.id}`)

    const session = await startSession(user.id, user.role)
    logger.info(`New session started: ${session.id}, ends at ${session.activeUntil.toISOString()}`)

    await setSessionCookie(session)
    redirect('/login')
  },
  functionName: 'Register action',
  globalErrorMessage: "We couldn't create an account for you, please try again or log in with an existing account.",
})

export const signInAction = publicFormAction({
  schema: signInSchema,
  serverFn: async ({data, logger}) => {
    const user = await getUserByEmail(data.email)

    // Als we meteen een unauthorized terug geven nadat een gebruiker niet gevonden is in de database, kan een aanvaller
    // hieruit afleiden dat het e-mailadres niet bestaat.
    // Vervolgens kan de aanvaller overgaan naar andere email adressen, en moet deze geen tijd meer spenderen aan het adres
    // dat niet bestaat.
    // Als oplossing voegen we een alternatief wachtwoord toe dat gebruikt wordt als de gebruiker niet gevonden is in de
    // database.
    // Omdat we nu in alle gevallen een wachtwoord hashen, is het moeilijker om te bepalen of een e-mailadres bestaat of
    // niet op basis van de response tijd.
    const timingSafePassword = `${hashOptions.iterations}$${hashOptions.keyLength}$preventTimingBasedAttacks123$${getSalt()}`
    const isValidPassword = verifyPassword(user?.password ?? timingSafePassword, data.password)

    if (!isValidPassword) {
      logger.warn(`Failed sign in attempt for ${data.email}.`)
      return {
        success: false,
        errors: {
          errors: ['No account found with the given email/password combination.'],
        },
      }
    }

    logger.info(`Successful authentication request for ${user!.id}`)
    const session = await startSession(user!.id, user!.role)
    logger.info(`New session started: ${session.id}, ends at ${session.activeUntil.toISOString()}`)

    await setSessionCookie(session)

    // De gebruiker is ingelogd, dus redirecten we
    redirect('/login')
  },
  functionName: 'Sign in action',

})

/**
 * Pas de profielgegevens van de ingelogde gebruiker aan.
 *
 * @param _prevData De vorige data die ingestuurd werd naar de actie. We maken hier geen gebruik van, de parameter is
 * enkel aanwezig om de signatuur van de functie gelijkt te stellen met wat Next.js/React verwacht.
 * @param formData De data die ingestuurd werd naar de actie.
 */
export const updateProfileAction = protectedFormAction({
  schema: updateUserSchema,
  serverFn: async ({data, profile}) => {
    // Het is belangrijk dat het id van de gebruiker opgehaald wordt op basis van de sessie (via de backend) en niet
    // zomaar door de client ingevuld kan worden.
    // Als je de formuliergegevens die de client doorstuurt blindelings vertrouwd, kan een kwaadwillige gebruiker data van
    // andere gebruikers aanpassen.
    await updateUser({...data, id: profile.id})

    // Het profiel wordt gebruikt in de Navbar component, aangezien deze component op de homepagina staat moeten we
    // het root path van de applicatie revalideren.
    revalidatePath('/login', 'layout')
  },
  functionName: 'Update profile action',
})

/**
 * Log uit en redirect naar de homepagina.
 */
export const signOutServerFunction = protectedServerFunction({
  serverFn: async ({logger}) => {
    // Deze server action heeft geen parameters, dit betekent dat we deze actie niet kunnen aanroepen via een formulier.
    // De action kan echter wel gewoon opgeroepen worden als klik handler op een knop.
    const sessionId = await getSessionId()

    if (sessionId) {
      await stopSession(sessionId)
      logger.info(`Session stopped: ${sessionId}.`)

      await clearSessionCookie()
    }

    redirect('/login')
  },
  functionName: 'Sign out action',
})

/**
 * Pas de rol van een gebruiker aan.
 *
 * @param _prevData De vorige data die ingestuurd werd naar de actie. We maken hier geen gebruik van, de parameter is
 * enkel aanwezig om de signatuur van de functie gelijkt te stellen met wat Next.js/React verwacht.
 * @param formData De data die ingestuurd werd naar de actie.
 */
export const updateUserRoleAction = protectedFormAction({
  schema: updateRoleSchema,
  serverFn: async ({logger, data: userInfo}) => {
    await updateUser(userInfo)
    revalidatePath('/admin', 'layout')
    logger.info(`Successfully updated ${userInfo.id}'s role to ${userInfo.role}.`)
  },
  functionName: 'Update user role action',
  requiredRoles: [Role.Admin],
})


export const deleteUserAction = publicFormAction({
  schema: deleteSchema,
  serverFn: async ({data: {id}, logger}) => {



    const profile = await getSessionProfileFromCookie()

    // is user logged in?
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling deleteUserAction`)
      return
    }

    // is user admin or headadmin?
    if (profile.role != Role.Admin && profile.role != Role.HeadAdmin)
    {
      logger.error(`Unauthorized user tried calling deleteUserAction, user: ${profile.id}`)
      return
    }

    // Check for id
    if (!id){
      throw new Error("Id not found")
    }


    const userToDelete = await GetUserById(id)

    // Prevent headadmin from being deleted
    if (userToDelete?.role == Role.HeadAdmin){
      logger.error(`${profile.id} tried calling deleteUserAction on HeadAdmin`)
      return
    }

    // prevent admins from deleting other admins
    if (userToDelete?.role == Role.Admin && profile.role != Role.HeadAdmin)
    {
      logger.error(`Admin: ${profile.id} tried calling deleteUserAction on Admin: ${userToDelete.id}`)
      return
    }

    // Delete user
    await DeleteUser(id)
    logger.info(`Successfully deleted ${id}`)

    redirect('/manage/user')

  },
  functionName: 'Delete user',
  globalErrorMessage: "Failed to delete user.",
})


export const createUserAction = publicFormAction({
  schema: createUserSchema,
  serverFn: async ({data: data, logger}) => {

    const profile = await getSessionProfileFromCookie()

    // is user logged in?
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling createUserAction`)
      return
    }

    // is user admin or headadmin?
    if (profile.role != Role.Admin && profile.role != Role.HeadAdmin)
    {
      logger.error(`Unauthorized user tried calling createUserAction, user: ${profile.id}`)
      return
    }

    // Admins cannot create admins
    if ((data.role == Role.Admin || data.role == Role.HeadAdmin) && profile.role != Role.HeadAdmin)
    {
      logger.error(`Admin tried assigning admin role to user, Admin: ${profile.id}`)
      return
    }

    const user = await createUser(data)
    logger.info(`created user: ${user.id}`)

    redirect('/manage/user')
  },
  functionName: 'Create user',
  globalErrorMessage: "Failed to create user.",
})


export const updateUserAction = publicFormAction({
  schema: updateUserSchema,
  serverFn: async ({data: data, logger}) => {

    const profile = await getSessionProfileFromCookie()

    // is user logged in?
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling updateUserAction`)
      return
    }

    // is user admin or headadmin?
    if (profile.role != Role.Admin && profile.role != Role.HeadAdmin)
    {
      logger.error(`Unauthorized user tried calling updateUserAction, user: ${profile.id}`)
      return
    }

    // does target user exist?
    if (!await GetUserById(data.id)){
      throw new Error("User not found.")
    }

    // Admins cannot create admins
    if ((data.role == Role.Admin || data.role == Role.HeadAdmin) && profile.role != Role.HeadAdmin)
    {
      logger.error(`Admin tried assigning admin role to user, Admin: ${profile.id}`)
      return
    }

    await updateUser(data)
    logger.info(`updated user: ${data.id}`)


    redirect('/manage/user')
  },
  functionName: "Update user",
  globalErrorMessage: "Failed to update user.",
})

export const manageFavoriteAction = publicFormAction({
  schema: manageFavoriteSchema,
  serverFn: async({data: {regimentId}, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried to add favorite regiment`)
      return
    }

    const userFavorites = await GetUserWithFavorites(profile.id)
    const alreadyFavorited = userFavorites?.favorites.some(fav => fav.id === regimentId)

    if (alreadyFavorited) {
      await RemoveFavorite(profile.id ,regimentId)
      logger.info(`Removed favorite regiment ${regimentId} for user ${profile.id}`)
    }
    else {
      await AddFavorite(profile.id, regimentId)
      logger.info(`added favorite regiment ${regimentId} for user ${profile.id}`)
    }


  },
  functionName: 'Manage Favorite',
  globalErrorMessage: "Failed to manage Favorite",
})

