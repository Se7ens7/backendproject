
import {type FunctionComponent} from 'react'
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Crown } from "lucide-react"
import LoginForm from '@/components/custom/loginForm'



const LoginPage: FunctionComponent = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <Crown className="h-12 w-12 text-accent mb-2" />
          <CardTitle className="text-2xl font-serif">Welcome Back</CardTitle>
          <CardDescription>Enter your credentials to access Napoleonic Era</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm register={false}/>
          <div className="mt-4 text-center text-sm">
            <span className="text-muted-foreground">Don't have an account? </span>
            <Link href="/register" className="text-accent hover:underline">
              Register
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default LoginPage

