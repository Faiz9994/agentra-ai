import { useState } from "react"
import { cn } from "cn"
import { FaGoogle } from "react-icons/fa"
import { Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
} from "@/components/ui/field"
import { signInWithPopup } from "firebase/auth"
import { auth, googleProvider } from "@/firebase"
import { login } from "@/features/auth"
import { useDispatch } from "react-redux"
import { setUserData } from "@/redux/userSlice"
import { useNavigate } from "react-router-dom"

export function LoginForm({
  className,
  ...props
}) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  const handleGoogleLogin = async () => {
    if (loading) return
    setLoading(true)
    setErrorMsg("")

    try {
      const result = await signInWithPopup(auth, googleProvider)
      const token = await result.user.getIdToken()
      const data = await login(token)
      dispatch(setUserData(data))
      navigate("/", { replace: true })
    } catch (error) {
      console.error("Google login failed:", error)
      setErrorMsg(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to sign in. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={cn("flex flex-col gap-5", className)} {...props}>
      <Card className="border-0 bg-transparent py-0 shadow-none ring-0">
        <CardHeader className="space-y-2.5 px-0 text-left">
          <div className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-border bg-muted px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase text-muted-foreground">
            <Layers className="size-3" />
            <span>Workspace Access</span>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight text-foreground">
            Sign in to Agentra
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed text-muted-foreground">
            Orchestrate custom AI agents with persistent memory and real-time MCP tools.
          </CardDescription>
        </CardHeader>

        <CardContent className="px-0 pt-3">
          <form>
            <FieldGroup>
              <Field>
                <Button
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  type="button"
                  className="h-11 w-full gap-2.5 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-xs transition hover:opacity-90 disabled:opacity-60"
                >
                  <FaGoogle className="size-4" />
                  <span>{loading ? "Signing in..." : "Continue with Google"}</span>
                </Button>
              </Field>

              {errorMsg && (
                <p className="rounded-xl border border-red-500/25 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-600 dark:text-red-400">
                  {errorMsg}
                </p>
              )}
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
